# Qasas Vocabulary

Learn the Word Smart I & II words (Hit Parade first) through prophet stories, then practise with shuffled quizzes and spaced repetition. Works fully offline. Phone and laptop sync through your own free Firebase account.

**How to use it:** Open **Plan**, choose a 7, 14, 20, 30 or 60-day plan (20 days is the default: 15 days of learning, 5 of practice), and start with **Today**. Read the day's story and tap any highlighted word to hear it pronounced, with its Bangla meaning, synonyms, antonyms and example sentences. Use **Words** to see which words you have covered and which are still to come.

Then open **Practice**: the quiz shuffles questions and answer options every time, and words you miss come back more often. A word is marked mastered after three correct answers spaced at least three hours apart. If the sound is silent on your phone, install English text-to-speech data in the phone's settings (Text-to-speech output).

- **Web version:** https://ragib-a.github.io/qasas-vocab/
- **Android APK:** https://github.com/ragib-a/qasas-vocab/releases/latest/download/Qasas-Vocabulary.apk

Every push to `main` rebuilds both automatically (see the Actions tab).

## Install

**Android:** download the APK link above on your phone and open it. If Android asks, allow "Install unknown apps" for your browser. To update, download and open the new APK the same way. Your progress stays.

**Laptop:** open the web link in Chrome. To install it as an app, use the install icon in the address bar. After the first visit it works with no internet.

## Set up sync (free, about 5 minutes, once)

1. Go to https://console.firebase.google.com, sign in with Google, and click **Create a project**. Name it `qasas-vocab`. You can turn Google Analytics off. Firebase's free Spark plan needs no card.
2. In the left menu, open **Build → Authentication → Get started → Email/Password**, turn it **on**, and save.
3. Open **Build → Firestore Database → Create database**. Pick a location near you (for example `asia-south1`) and start in **production mode**.
4. In Firestore, open the **Rules** tab, replace everything with the contents of [`firestore.rules`](firestore.rules), and click **Publish**.
5. Go to **Project settings** (gear icon) → **Your apps** → the web icon `</>`. Register an app named `qasas`; Hosting is not needed. Copy the `firebaseConfig = { ... }` block it shows.
6. Paste that block into `www/config.js` in this repository, replacing `firebase: null` (for example `firebase: { apiKey: "...", authDomain: "...", ... }`), and commit. The web version and a new APK then build with sync turned on. Alternatively, paste it into the app under **Plan → Sync settings** on each device.
7. In the app, open **Plan** and choose **Create account** with any email and password, then **Sign in** with the same details on your other device.

Progress is saved on the device first and synced whenever you are online, so offline study is never lost. Two devices that study different words offline merge cleanly.

## Content

Stories and word cards live in `www/content/` (`b001.json`, …). The app downloads new content by itself when it is online, so you don't need a new APK for it.
