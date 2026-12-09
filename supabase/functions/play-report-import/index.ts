// play-report-import
// Copies Google Play Console report CSVs from the Play report bucket into Supabase (schema `play`).
// Auth to Google: service account JSON in Edge Function secret PLAY_SA_KEY_JSON (read-only scope).
// Auth to this function: header `x-cron-token` must equal Vault secret `play_import_cron_token`.
// Idempotent: a file is re-imported only when its GCS generation changes.
// Body (all optional): { "months": 2, "types": ["installs", ...], "max_files": 40 }

import postgres from "npm:postgres@3.4.5";

const BUCKET = "pubsite__rev_03389579663493515878";
const PACKAGE = "com.oyoysoft.keepnotes";
const SCOPE = "https://www.googleapis.com/auth/devstorage.read_only";

// Which reports and which breakdowns to keep (others are ignored to keep the DB small).
const SOURCES: { type: string; prefix: string; dims: string[] | null }[] = [
  { type: "installs", prefix: "stats/installs/", dims: ["overview", "country"] },
  { type: "store_performance", prefix: "stats/store_performance/", dims: ["country", "traffic_source"] },
  { type: "ratings", prefix: "stats/ratings/", dims: ["overview", "country"] },
  { type: "crashes", prefix: "stats/crashes/", dims: ["overview", "app_version"] },
  { type: "reviews", prefix: "reviews/", dims: null },
  { type: "subscriptions", prefix: "financial-stats/subscriptions/", dims: ["country"] },
];

const sql = postgres(Deno.env.get("SUPABASE_DB_URL")!, { prepare: false, max: 1 });

// ---------- helpers ----------
function b64url(bytes: Uint8Array): string {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
const enc = new TextEncoder();

function pemToDer(pem: string): ArrayBuffer {
  const b64 = pem.replace(/-----[^-]+-----/g, "").replace(/\s+/g, "");
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out.buffer;
}

async function getAccessToken(): Promise<string> {
  const raw = Deno.env.get("PLAY_SA_KEY_JSON");
  if (!raw) throw new Error("Secret PLAY_SA_KEY_JSON is not set");
  const sa = JSON.parse(raw);
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(enc.encode(JSON.stringify({ alg: "RS256", typ: "JWT" })));
  const claims = b64url(enc.encode(JSON.stringify({
    iss: sa.client_email, scope: SCOPE, aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600,
  })));
  const key = await crypto.subtle.importKey(
    "pkcs8", pemToDer(sa.private_key), { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"],
  );
  const sig = new Uint8Array(await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, enc.encode(`${header}.${claims}`)));
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${header}.${claims}.${b64url(sig)}`,
    }),
  });
  if (!res.ok) throw new Error(`Google token error ${res.status}: ${await res.text()}`);
  return (await res.json()).access_token;
}

type GcsObject = { name: string; generation: string; updated: string; size: string };

async function listObjects(token: string, prefix: string): Promise<GcsObject[]> {
  const out: GcsObject[] = [];
  let pageToken = "";
  do {
    const u = new URL(`https://storage.googleapis.com/storage/v1/b/${BUCKET}/o`);
    u.searchParams.set("prefix", prefix);
    u.searchParams.set("fields", "items(name,generation,updated,size),nextPageToken");
    if (pageToken) u.searchParams.set("pageToken", pageToken);
    const res = await fetch(u, { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) throw new Error(`List ${prefix} failed ${res.status}: ${await res.text()}`);
    const j = await res.json();
    out.push(...(j.items ?? []));
    pageToken = j.nextPageToken ?? "";
  } while (pageToken);
  return out;
}

function decode(buf: ArrayBuffer): string {
  const b = new Uint8Array(buf);
  if (b[0] === 0xff && b[1] === 0xfe) return new TextDecoder("utf-16le").decode(b.subarray(2));
  if (b[0] === 0xfe && b[1] === 0xff) return new TextDecoder("utf-16be").decode(b.subarray(2));
  if (b[0] === 0xef && b[1] === 0xbb && b[2] === 0xbf) return new TextDecoder("utf-8").decode(b.subarray(3));
  // No BOM: guess UTF-16LE if every other byte is zero in the first chunk
  let zeros = 0;
  for (let i = 1; i < Math.min(b.length, 200); i += 2) if (b[i] === 0) zeros++;
  return zeros > 40 ? new TextDecoder("utf-16le").decode(b) : new TextDecoder("utf-8").decode(b);
}

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [], field = "", inQ = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQ) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; } else inQ = false;
      } else field += c;
    } else if (c === '"') inQ = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.length > 1 || row[0] !== "") rows.push(row);
      row = [];
    } else field += c;
  }
  if (field !== "" || row.length) { row.push(field); rows.push(row); }
  return rows;
}

// e.g. installs_com.x_202611_country.csv, reviews_com.x_202611.csv, subscriptions_com.x_prod_202611_country.csv
function parseName(name: string): { month: string; dimension: string | null } | null {
  const file = name.split("/").pop()!;
  if (!file.includes(PACKAGE) || !file.endsWith(".csv")) return null;
  const m = file.match(/_(\d{6})(?:_([a-z_]+))?\.csv$/);
  return m ? { month: m[1], dimension: m[2] ?? null } : null;
}

function monthsBack(n: number): Set<string> {
  const s = new Set<string>();
  const d = new Date();
  for (let i = 0; i < n; i++) {
    const x = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() - i, 1));
    s.add(`${x.getUTCFullYear()}${String(x.getUTCMonth() + 1).padStart(2, "0")}`);
  }
  return s;
}

function toDate(v: string | undefined): string | null {
  if (!v) return null;
  const m = v.match(/^(\d{4}-\d{2}-\d{2})/);
  return m ? m[1] : null;
}

const DATE_COLS = ["Date", "Review Submit Date and Time"];
const NON_DIM = new Set(["Date", "Package Name", "Package name"]);

// ---------- handler ----------
Deno.serve(async (req) => {
  // Auth: compare header with Vault secret
  const provided = req.headers.get("x-cron-token") ?? "";
  const [{ secret }] = await sql`select decrypted_secret as secret from vault.decrypted_secrets where name = 'play_import_cron_token'`;
  if (!provided || provided !== secret) return new Response("unauthorized", { status: 401 });

  const body = req.method === "POST" ? await req.json().catch(() => ({})) : {};
  const months = monthsBack(Math.min(Math.max(Number(body.months ?? 2), 1), 24));
  const types: string[] | null = Array.isArray(body.types) ? body.types : null;
  const maxFiles = Math.min(Math.max(Number(body.max_files ?? 40), 1), 200);

  const [run] = await sql`insert into play.import_runs (params) values (${sql.json(body)}) returning id`;
  const stats = { listed: 0, imported: 0, unchanged: 0, remaining: 0, rows: 0 };

  try {
    const token = await getAccessToken();
    const known = new Map<string, string>(
      (await sql`select object_name, generation from play.report_files`).map((r) => [r.object_name, r.generation]),
    );

    const todo: { obj: GcsObject; type: string; month: string; dimension: string | null }[] = [];
    for (const src of SOURCES) {
      if (types && !types.includes(src.type)) continue;
      for (const obj of await listObjects(token, src.prefix)) {
        const p = parseName(obj.name);
        if (!p || !months.has(p.month)) continue;
        if (src.dims && !(p.dimension && src.dims.includes(p.dimension))) continue;
        stats.listed++;
        if (known.get(obj.name) === obj.generation) { stats.unchanged++; continue; }
        todo.push({ obj, type: src.type, month: p.month, dimension: p.dimension });
      }
    }

    for (const t of todo.slice(0, maxFiles)) {
      const res = await fetch(
        `https://storage.googleapis.com/storage/v1/b/${BUCKET}/o/${encodeURIComponent(t.obj.name)}?alt=media`,
        { headers: { Authorization: `Bearer ${token}` } },
      );
      if (!res.ok) throw new Error(`Download ${t.obj.name} failed ${res.status}: ${await res.text()}`);
      const rows = parseCsv(decode(await res.arrayBuffer()));
      const header = (rows.shift() ?? []).map((h) => h.trim());
      const dateIdx = header.findIndex((h) => DATE_COLS.includes(h));
      const dimIdx = t.dimension && t.dimension !== "overview" ? header.findIndex((h) => !NON_DIM.has(h)) : -1;

      const records = rows.map((r, i) => {
        const data: Record<string, string> = {};
        header.forEach((h, k) => { data[h] = r[k] ?? ""; });
        return {
          object_name: t.obj.name, row_num: i + 1, report_type: t.type, dimension: t.dimension,
          row_date: dateIdx >= 0 ? toDate(r[dateIdx]) : null,
          dim_value: dimIdx >= 0 ? (r[dimIdx] ?? null) : null,
          data,
        };
      });

      await sql.begin(async (tx) => {
        await tx`insert into play.report_files ${tx({
          object_name: t.obj.name, report_type: t.type, month: t.month, dimension: t.dimension,
          generation: t.obj.generation, object_updated: t.obj.updated, size_bytes: Number(t.obj.size),
          row_count: records.length, columns: header, imported_at: new Date(),
        })} on conflict (object_name) do update set
          generation = excluded.generation, object_updated = excluded.object_updated, size_bytes = excluded.size_bytes,
          row_count = excluded.row_count, columns = excluded.columns, imported_at = excluded.imported_at`;
        await tx`delete from play.report_rows where object_name = ${t.obj.name}`;
        for (let i = 0; i < records.length; i += 500) {
          const batch = records.slice(i, i + 500).map((r) => ({ ...r, data: tx.json(r.data) }));
          await tx`insert into play.report_rows ${tx(batch)}`;
        }
      });
      stats.imported++;
      stats.rows += records.length;
    }
    stats.remaining = Math.max(todo.length - maxFiles, 0);

    await sql`update play.import_runs set finished_at = now(), status = 'ok', files_listed = ${stats.listed},
      files_imported = ${stats.imported}, files_unchanged = ${stats.unchanged}, files_remaining = ${stats.remaining},
      rows_imported = ${stats.rows} where id = ${run.id}`;
    return Response.json({ ok: true, run_id: run.id, ...stats });
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    await sql`update play.import_runs set finished_at = now(), status = 'error', error = ${msg.slice(0, 2000)},
      files_listed = ${stats.listed}, files_imported = ${stats.imported}, rows_imported = ${stats.rows} where id = ${run.id}`;
    return Response.json({ ok: false, run_id: run.id, error: msg, ...stats }, { status: 500 });
  }
});
