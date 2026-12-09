# Keep Notes: product brief

App id `com.oyoysoft.keepnotes`. Written 2026-12-09 from the code on `work` (3.2.1 plus the BF-31 fix) and the release build. Anything I could not confirm in code or build output is marked **UNVERIFIED**. Where the source is a project doc rather than code, it says so.

## 1. Current version and release date
- **3.2.1**: versionName in `app/build.gradle.kts`. The CI build for Play is versionCode **1197**.
- **Uploaded to the Play internal testing track on 2026-12-08** by the release workflow on `main`.
- **Production release date: UNVERIFIED.** Promoting 1197 to production is a manual Play Console step.
- Earlier releases: 3.2.0 (versionCode 1188, built 2026-12-07). 3.0 reached Play on 2026-12-02, per `docs/phases/README.md`.

## 2. Features that exist now
Paths are as the user reaches them. The Notes and Folders tabs are on Home.

**Writing and organising**
- **Text notes:** Home + (a tap starts a note by default). One document can mix headings, text, checklists, photos, sketches and voice clips.
- **Formatting:** editor toolbar. Bold, italic, underline, strikethrough, bulleted and numbered lists, headings.
- **Checklists:** Home + → Checklist, or the checklist tool in the editor. Settings → Notes → "Move ticked items to the bottom" puts ticked items under "Completed".
- **Autosave with undo and redo:** in the editor.
- **Tappable links, phone numbers and emails:** tap them in a note to Open, Call, Email or Copy.
- **Folders and subfolders:** Home → Folders tab, or New folder. Folders can have an icon and a colour.
- **Note colours:** note menu → Note colour.
- **Pin:** note menu or long-press selection.
- **Tags:** note menu → Tag. Home menu → Tags manages them.
- **Archive:** note menu → Archive. Home menu → Archive.
- **Trash:** deleted notes go here. Home menu → Trash, where you can restore, delete forever or empty it. Free keeps 30 days, Pro keeps 90.
- **Search:** the search button on Home or in a folder. It can be limited to one folder.
- **Sort and view:** Sort menu (Last edited, Date created, Title A–Z or Z–A). Grid or list view.
- **Bulk select:** long-press notes, then move, delete, archive, pin, tag or colour them.
- **Note info:** note menu. Shows created and edited dates, folder, word and character counts, photos, drawings and reminder.
- **Text size:** Settings → Notes → Text size (Small, Medium or Large).
- **What + does:** Settings → Notes → "Tapping +". Choose Start a note or Choose a type; holding + does the other one.

**Capture**
- **Photos:** Home + → Photo, or the camera and gallery in the editor. Free notes hold 3 photos each.
- **Sketches:** Home + → Sketch, or a sketch inside a note. Pen, eraser and 6 colours are free; marker, highlighter and custom colours are Pro.
- **Scan text (OCR):** Home + → Scan text. Takes a photo with the camera and turns the text into an editable note. Uses the on-device ML Kit model.
- **Voice notes (Pro):** Home + → Voice, or the microphone in the editor. Recording continues in the background through a foreground service. Clips play back inside the note.
- **Receive shares:** other apps can share text or images to Keep Notes, which opens a new note.

**Reminders**
- **Reminders on a note:** the reminder sheet in the note. They fire as notifications, are set again after a reboot, and a checklist item can be ticked from the notification.
- **Reminders list:** Home menu → Reminders.
- **Repeating reminders (Pro):** daily, weekly, monthly or yearly.
- **Free limit:** 5 active reminders.

**Sharing and export**
- **Share a note** (note menu → Share) as:
  - PDF, A4 or Letter. Free PDFs carry a footer; Pro PDFs don't.
  - One tall PNG image.
  - Plain text.
  - Markdown.
- **Share a sketch as a picture:** from the drawing screen, with an optional transparent background.

**Home screen**
- **Quick capture widget (free):** new note, list, sketch, photo or scan in one tap.
- **Note widget (Pro):** shows one note, and checklist items can be ticked on the widget.
- **Recent notes widget (Pro):** the newest notes, one tap to open.
- **Launcher shortcuts:** long-press the app icon for New note, New checklist or New drawing.

**Security**
- **App lock (free):** Settings → Security → App lock. Uses fingerprint, face or screen lock. "Lock after" can be Immediately, 1, 5 or 30 minutes. While locked, notes are hidden in recent apps.
- **Lock a single note (free):** note menu → Lock note. The text is encrypted with AES-256-GCM using a key in the Android Keystore. A locked note is hidden from search and previews, and screenshots are blocked while it is open.

**Backup and sync**
- **Export backup:** Settings → Backup. Saves a `.knbackup` file, with an optional password (PBKDF2-HMAC-SHA256 key, AES-256-GCM).
- **Import backup:** Settings → Backup.
- **Import old backup (.mem):** Settings → Backup. Reads backups from Keep Notes 1.x.
- **Google Drive backup:** Settings → Backup → Choose a Google account. Backups go to the hidden app folder in the user's own Drive, and the latest 5 are kept. "Back up now" and "Restore from Drive" are by hand; restoring merges and makes a safety copy first.
- **Sync across phones (Pro):** Settings → Backup → "Sync across your phones". Syncs notes, folders, tags and photos through the user's Drive app folder. It runs about every 6 hours and has a "Sync now" button. On first sync the user chooses Combine both, Use Drive's notes or Use this phone's notes. If a note changed on two phones, the app keeps both versions as a copy.

**Look and feel**
- **Theme:** Settings → Appearance. System, light or dark.
- **App colour and font:** Green and Inter are free; the others are Pro.
- **Dynamic colour (Pro):** matches the wallpaper on Android 12 and later.

**Other**
- **Keep Notes Pro page:** Settings → See plans, or a Pro prompt anywhere in the app.
- **In-app update prompt:** Play in-app updates, plus a required-update screen controlled by Firebase Remote Config. It offers "Back up my notes" before updating.
- **News and offers notifications:** Firebase Cloud Messaging. A push with type "pro" opens the Pro page.
- **Privacy settings:** Settings → Privacy. Usage statistics, Crash reports, Privacy options (the ad consent form) and Privacy policy.

## 3. Features NOT present (do not claim)
- **Accounts:** no sign-in or Keep Notes account (Google or Apple). Phase 5.2 and 5.3 are not built. Pro is tied to the Google Play account through RevenueCat.
- **Other platforms:** no iOS app, web app or desktop app.
- **Collaboration:** no shared notes, no real-time co-editing, no sharing a live note with another person.
- **Version history:** `ProGate.canSaveVersionHistory` exists, but no feature uses it.
- **Document scanner:** no crop, deskew or multi-page scanning. Scan text is one photo turned into text.
- **Tablet layout:** no two-pane tablet or foldable layout. No drag and drop between folders.
- **Bulk Markdown export:** no export of a folder or all notes to Markdown or zip. Only a single note can be shared as Markdown.
- **Attachments:** only images, sketches and voice recordings. No PDFs or other files.
- **End-to-end encrypted sync:** Drive backups without a password and sync files are plain data in the user's Drive app folder. Sync files are "plain JSON" per `SyncFormat.kt`. Only the user's Google account protects them.
- **Not built:** in-app review prompt, stylus pressure or palm rejection, infinite canvas.
- **Not built:** Wear OS, AI features, journal or diary mode, password manager, calendar integration.
- **Ads:** "No ads" in Free is not true once ads are turned on. See section 5.

## 4. Free vs Pro
Rule in code (`ProGate`): limits only stop adding more, and nothing a user already has is ever locked. The Pro page says: "Everything free stays free. Pro adds more."

| Feature | Free | Pro |
|---|---|---|
| Notes, folders, checklists, sketches, scan text | Unlimited | Unlimited |
| Photos per note | 3 | Unlimited |
| Active reminders | 5 | Unlimited |
| Repeating reminders | — | Yes |
| Voice notes (record) | — (existing clips still play) | Yes |
| Trash keeps deleted notes | 30 days | 90 days |
| PDF footer | Always added | Off; PDF options available |
| App colour and font | Green and Inter | All |
| Dynamic colour | — | Yes |
| Note colours | Default + amber, green, blue, pink | All |
| Folder icons | 5 basic | All |
| Folder colours | 6 | All 9 |
| Drawing tools | Pen, eraser, 6 colours | + marker, highlighter, custom colours |
| Widgets | Quick capture | + Note and Recent notes |
| Google Drive | Manual backup and restore | + Automatic sync across phones |
| Ads | Banner (when ads are on) | None |
| App lock and locked notes | Free | Free |

- **Plans** (RevenueCat entitlement `pro`):
  - Monthly and Yearly: subscription `keepnotes_pro`.
  - Lifetime: `keepnotes_pro_lifetime`.
- **Free trial:** the app supports trials and sale prices from Play offers.
- **Thank-you month:** users upgrading from 1.x get 30 days of Pro free (`ProStatusCalculator.THANK_YOU_MILLIS`).
- **Prices:** not in code; the app shows whatever Google Play returns.
  - **UNVERIFIED**, from `docs/07` (set in Play Console, US prices): Monthly $3.99 with a 7-day trial; Yearly $29.99 with a 15-day trial; Lifetime $49.99.

## 5. Ads
- **SDK:** Google Mobile Ads (AdMob) `play-services-ads` 23.6.0, with Google UMP 3.1.0 for consent. Ads start only after consent.
- **Format:** one anchored adaptive banner.
- **Where:** only at the bottom of the Home Notes tab, only for free users. Never on folders, the editor or other screens.
- **Status in the Play build:**
  - The release build shows ads only if the `ADS_ENABLED` repository variable is `true` and real AdMob ids are set.
  - The 3.2.1 Play build was made with `ADS_ENABLED: false`, so it shows **no ads**. The owner said AdMob is not approved yet.
  - Debug and beta builds show test ads.
- **Permission:** the app declares the Advertising ID permission (`AD_ID`).

## 6. Data and privacy
- **Account:** not needed. There is no sign-in, and the app works fully without a Google account. Drive features ask the user to pick a Google account and grant only the `drive.appdata` scope.
- **Storage:** notes live in a local Room database (`data.db`) and an attachments folder on the phone.
- **Cloud sync:** optional and Pro only. It runs through the user's own Google Drive hidden app folder; there is no Keep Notes server.
- **Backup:**
  - Manual `.knbackup` file, with an optional password.
  - Manual Google Drive backup (free).
- **Android's own backup:** Auto Backup and device transfer include `data.db`, attachments and settings. Excluded: app lock, note keys, widget, Drive backup and Drive sync settings.
  - So locked notes restored this way can't be opened on the new phone, because their key stays behind. The app tells users "Keep it on this phone".
- **Encryption:**
  - Locked notes: AES-256-GCM with a key in the Android Keystore.
  - Password-protected backups: PBKDF2-HMAC-SHA256 key, AES-256-GCM.
  - Drive sync files and unprotected backups are not encrypted by the app.
- **What leaves the device:**
  - Firebase Crashlytics crash reports. On by default in release; can be switched off in Settings → Privacy.
  - Firebase Analytics usage events. On by default in release; can be switched off. Off in debug and beta builds. The event list is fixed and carries no note content (section 8).
  - Firebase Cloud Messaging token, for news and offers notifications.
  - Firebase Remote Config fetch, for required updates.
  - RevenueCat: an anonymous app user id and Play purchase data.
  - AdMob: Advertising ID and ad requests. Only when ads are on, and subject to UMP consent.
  - Google Drive: notes and attachments, only when the user turns on Drive backup or sync.
  - Play in-app updates.
- **Analytics and crash SDKs:**
  - Firebase BoM 34.0.0: Crashlytics, Analytics, Messaging, Remote Config.
  - RevenueCat 11.5.0.
- **Never sent (project rule in `CLAUDE.md`):** note text, titles, folder or tag names, and scanned text never go to analytics.
- **Target audience:** 13+, not designed for children (`store/data-safety-3.0.md`).

## 7. Offline behaviour
- **Works offline:**
  - Every note feature: create, edit, organise, search, reminders, widgets.
  - Locking notes.
  - Scan text: the bundled ML Kit model needs no network.
  - Export and import of backup files.
  - Sharing as PDF, image, text or Markdown.
- **Needs internet:**
  - Drive backup, restore and sync. Sync pauses with "Sync paused: no internet" and continues by itself when back online.
  - Buying or restoring Pro. Pro status is cached, so Pro keeps working offline.
  - Ads, push, analytics and crash upload.

## 8. Analytics events (names only)
From `domain/analytics/Analytics.kt`:
- `note_created`
- `folder_created`
- `ocr_used`
- `voice_recorded`
- `backup_done`
- `restore_done`
- `app_lock_enabled`
- `checklist_item_done`
- `drawing_shared`

## 9. Languages and RTL
- **Languages:** English (default), German, Spanish, Japanese, Dutch (`values`, `-de`, `-es`, `-ja`, `-nl`).
- **Translation quality:** the non-English texts were written by Claude and have not been checked by native speakers (`store/listing.md`).
- **RTL:** the manifest sets `android:supportsRtl="true"`, but there is no right-to-left language. **RTL layout has not been tested (UNVERIFIED).**

## 10. Minimum Android version and app size
- **Minimum Android:** 8.0, API 26 (`minSdk = 26`). Target and compile SDK 36.
- **Release files for 3.2.0:**
  - App bundle (AAB): 34.3 MB.
  - Universal release APK: 50.5 MB.
- **Download size from Play: UNVERIFIED.** Play serves per-device splits, so it will be smaller than the APK. The exact figure is in Play Console → App bundle explorer.

## 11. Known bugs and limitations
- **Navigation crash (BF-31):** back-swipe on a folder while opening a new sketch could crash. Fixed on `work`, but **not in 3.2.1**; it ships with the next release.
- **Stale Pro copy (BF-32):** in 3.2.1 the Pro page's "Compare Free and Pro" sheet ends with "Coming soon: Google Drive sync and widgets", although both already ship. Its table also leaves out voice notes, widgets, drawing tools and colours. Fixed on `work` (2026-12-09); ships with the next release.
- **Locked notes:**
  - They open only on the phone that locked them, while it has a screen lock.
  - They can't be shown in widgets.
  - They are left out of password-less file exports.
  - They are included in Drive backups.
  - Sync behaviour for locked notes: **UNVERIFIED**.
- **Pro is per Play account, not per Keep Notes account:** there is no sign-in, so Pro can't move to iOS later until Phase 5.2 and 5.3 are built.
- **Ads are off in the Play build** until AdMob approval and `ADS_ENABLED` is set.
- **Rare empty note (not reproduced):** starting a checklist from the launcher shortcut while typing fast once left an extra empty text note (`docs/design-review-2026-11-25.md`).
- **Crashlytics noise:** two library crashes come from Google Play's pre-launch robot (Glance `ActionTrampolineActivity`, AdMob `NotificationHandlerActivity`). They are not seen from real users.
- **Translations** are unreviewed (section 9). **RTL** is untested.
- **Drive storage:** Drive sync and backup count toward the user's Google Drive storage. Sync pauses when Drive is full.

## 12. Roadmap: next 3 planned features
**UNVERIFIED as an order.** `docs/phases/phase-6-later.md` says the order is "to be decided after 3.1". These are the most concrete items left in the docs:
1. **Sign-in with Google or Apple, and Pro on every device** (Phase 5.2 and 5.3). The plan is done; it waits for the iOS app.
2. **Version history (Pro)** (Phase 6.2). The free/Pro rule for it is already in code.
3. **One of the other Phase 6 candidates:** document scanner (6.5), tablet and foldable two-pane layout (6.6), or Markdown/zip export of a folder (6.7). No priority is set.

## 13. Who the app is built for, in the developer's words
The docs have no single audience statement. The closest are:
- **Product goal (`docs/02-product-requirements.md`):** "Lets people write a note instantly, without creating a folder first," and "Adds the features users expect from a note app in 2026: checklists, images, text scanning, security, sync, widgets, dark mode". It must also keep every existing user's notes and folders when they update.
- **Store listing (`store/listing.md`):** "a fast, simple notepad and notes app for everything you want to remember: shopping lists, to-do lists, class notes, meeting notes, trip plans, ideas and quick sketches."
- **Data safety (`store/data-safety-3.0.md`):** 13+, "not designed for children".
- **ASO notes (`store/aso-keywords.md`):** not built to be a diary, journal or password manager.
