# Partners' Calendar — offline app setup

This folder is the offline version of your calendar. It is an installable web app (a PWA). It:

- opens with **no internet** after the first visit
- saves changes on the device while you are offline
- **syncs automatically** between Jae's and Ogma's devices when you reconnect, through Google Firebase

Total time: about 20–30 minutes. Everything here is free.

## What's in the folder

| File | What it does |
|---|---|
| `index.html` | The app itself |
| `sw.js` | Service worker: keeps a copy of the app on the device so it opens offline |
| `manifest.webmanifest` + `icons/` | Makes it installable, with its own icon |
| `firebase-config.js` | Where you paste your Firebase settings (step 4) |
| `firestore.rules` | Security rules: only the two of you can see your data (step 3) |

---

## Step 1 — Create a Firebase project

1. Go to **https://console.firebase.google.com** and sign in with your Google account.
2. Click **Create a project** (or **Add project**). Name it `partners-calendar`.
3. Turn **Google Analytics off**. You don't need it. Click **Create project**.

## Step 2 — Turn on Google sign-in

1. In the left menu: **Build → Authentication → Get started**.
2. Open the **Sign-in method** tab, choose **Google**, and switch it to **Enable**.
3. Pick your email as the support email and click **Save**.

## Step 3 — Create the database and paste the security rules

1. Left menu: **Build → Firestore Database → Create database**.
2. Location: **asia-southeast1 (Singapore)**. It is the closest to the Philippines, and you can't change it later.
3. Choose **Start in production mode** and click **Create**.
4. Open the **Rules** tab. Delete everything there, paste in the **whole contents of `firestore.rules`**, and click **Publish**.

## Step 4 — Connect the app to Firebase

1. Click the **gear icon → Project settings**.
2. Under **Your apps**, click the **`</>` (Web)** icon. Name it `Partners Calendar`. Leave "Firebase Hosting" **unchecked**, then click **Register app**.
3. Firebase shows a block of code with `const firebaseConfig = { apiKey: ..., ... }`. Copy just the `{ ... }` part.
4. Open `firebase-config.js` in a text editor (Notepad or VS Code). Replace `null` with what you copied, so the line looks like this:

   ```js
   window.FIREBASE_CONFIG = {
     apiKey: "AIza...",
     authDomain: "partners-calendar-xxxx.firebaseapp.com",
     projectId: "partners-calendar-xxxx",
     storageBucket: "partners-calendar-xxxx.appspot.com",
     messagingSenderId: "123...",
     appId: "1:123...:web:abc..."
   };
   ```
5. Save the file.

> These values are **not passwords**. Every Firebase web app has them in public. Your data is protected by the rules from step 3.

## Step 5 — Put the app online (GitHub Pages, free)

1. Create a free account at **https://github.com** if you don't have one.
2. Click **+ → New repository**. Name it `partners-calendar`, set it to **Public**, and click **Create repository**.
3. On the new page, click **uploading an existing file**. Drag in **all the files and the `icons` folder** from this project, then click **Commit changes**.
4. Go to the repository's **Settings → Pages**. Under "Branch", choose **main** and **/ (root)**, then click **Save**.
5. Wait 1–2 minutes. Your app is now at:
   **`https://YOUR-GITHUB-USERNAME.github.io/partners-calendar/`**

## Step 6 — Allow your website address to use Google sign-in

1. Back in Firebase: **Authentication → Settings → Authorized domains → Add domain**.
2. Type **`YOUR-GITHUB-USERNAME.github.io`**, with no `https://` and no `/partners-calendar`. Click **Add**.

## Step 7 — Sign in and claim your calendars

1. **Jae:** open the website, tap **Sign in with Google**, type your name, and tap **I'm Partner 1**.
2. **Ogma:** open the same website on their own device, sign in with **their own** Google account, and tap **I'm Partner 2**.

Claim the **same partner numbers as in the Claude version** (Jae = Partner 1). The backup import uses them to know whose personal items are whose.

## Step 8 — Install it as an app

- **Android (Chrome):** open the website, then tap **⋮ → Install app** (or **Add to Home screen → Install**). An **Install app** button also appears at the top of the calendar.
- **Windows (Chrome or Edge):** click the install icon at the right end of the address bar, or **⋮ → Install Partners' Calendar**.

## Step 9 — Bring over your data from the Claude version

Each partner does this once, for their own data:

1. Open the **old calendar on claude.ai → Settings → Move to the offline app → Copy backup**. Doing this on a computer is easiest.
2. Open the **new app → Settings → Backup & import**, paste into the box, tap **Import backup**, then tap again to confirm.

What gets imported:
- your personal events and tasks, your routine and your wallet (tithes, offerings, owed to you and debts included)
- all shared events and tasks, and the business wallet

If you both import, the shared items don't duplicate.

## Step 10 — Test offline

1. Open the app once **with internet**. This saves it on the device.
2. Turn on **airplane mode** and close the app completely.
3. Open it again. It loads, and the top bar says **Offline · saved on this device**.
4. Add an event. The top bar says **Offline · 1 change waiting to sync**.
5. Turn airplane mode off. The top bar shows **Syncing changes…** and then **Live · synced**, and Ogma sees the event.

---

## Good to know

- **First visit needs internet.** After that, the app opens and works with no connection, and Google keeps you signed in.
- **If you both edit the same item while offline,** the one synced last wins. If you edit different things, both are kept.
- **Reminders and "due today" alerts** pop up only while the app is open. Tap **Settings → Turn on reminder notifications** to also get them as phone or computer notifications.
- **Free limits:** Firebase's free plan allows 50,000 reads and 20,000 writes per day. Two people use a tiny fraction of that.
- **Backups:** use **Settings → Download backup** now and then to keep a copy.

## Updating the app later

When Claude gives you changed files:
1. Upload them to the same GitHub repository: **Add file → Upload files**, then **Commit**.
2. In `sw.js`, raise the version number, for example change `pc-v1` to `pc-v2`. Then every device downloads the new version on its next online visit.
3. Never re-upload `firebase-config.js` with `null` in it. Keep your filled-in copy.

## Troubleshooting

| Problem | Fix |
|---|---|
| "This website address is not authorised yet" | Do step 6. The domain must exactly match `yourname.github.io`. |
| Sign-in popup does nothing | Allow pop-ups for the site, or try again. It falls back to a full-page sign-in. |
| Top bar says "Preview — Firebase not set up" | `firebase-config.js` still says `null`, or the upload didn't include your edited copy. |
| Blank page or "Open once with internet" when offline | The app was never opened online on this device. Open it once with internet. |
| Changes stay "waiting to sync" while online | Pull down to refresh or reopen the app. Check that step 3's rules were published. |
| "You don't have permission to change that" | You're trying to edit your partner's personal item, or you haven't claimed a partner slot yet. |
