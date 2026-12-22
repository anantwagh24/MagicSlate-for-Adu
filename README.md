# 🎨 Magic Slate - Learn & Trace

A cheerful, ad-free, child-safe mobile learning & tracing app built with **Expo (SDK 58) & React Native** for kids from **Kindergarten to 4th Standard** to practice **Marathi मुळाक्षरे (52 letters)**, **English Alphabets (A–Z / a–z)**, **Numbers (1–100)**, and **Number Spellings (ONE–ONE HUNDRED)** with finger tracing, Indian English & Marathi audio phonics, and interactive games.

---

## 📋 Prerequisites (To Reuse or Restore This Project)

Install these tools before running or building the project on any machine:

1. **Node.js** (LTS `v22.13+` or `v24+` recommended; `npm` is included automatically)
   - Verify with: `node -v && npm -v`
2. **Git** *(only needed if cloning from GitHub)*
   - Verify with: `git --version`
3. **For Mobile Testing (Optional):** Install **Expo Go** from Google Play Store / Apple App Store on your phone.
4. **For Cloud APK / AAB Builds (Optional):** Free [Expo (EAS)](https://expo.dev) account (`npx eas-cli` runs on demand without global installation).

> **No Xcode or Android Studio required** for development (via Expo Go / Web) or cloud builds (via EAS Build). Your exact dependency versions are locked in [`package-lock.json`](./package-lock.json).

---

## 🚀 How to Restore & Run From Scratch

If you deleted `node_modules/` locally or cloned fresh from GitHub:

```bash
# 1. Clone (skip if the project folder is already on your computer)
git clone https://github.com/anantwagh24/MagicSlate-for-Adu.git
cd MagicSlate-for-Adu

# 2. Reinstall all dependencies from package-lock.json
npm install

# 3. Start the Expo dev server (scan QR code with Expo Go, or press 'w' for Web)
npx expo start
```

### Other Useful Commands
```bash
npx expo start --web        # Open directly in your desktop browser
npx expo-doctor             # Check SDK compatibility & project health
```

### Building Android Releases (EAS Cloud)
```bash
# Login to Expo account (anantwagh24)
npx eas-cli login

# Build installable Android APK (direct sideload/testing)
npx eas-cli build -p android --profile preview

# Build Google Play Store production bundle (.aab)
npx eas-cli build -p android --profile production
```

> **Signing Keys:** Android release keystore credentials are stored remotely on Expo EAS servers under the `anantwagh24` project (`com.anant.foraditi`), so cloud builds work from any machine without keeping `.jks` key files locally.

---

## 📱 Features

1. **🌺 मराठी मुळाक्षरे (52-Letter Updated Varnamala)**
   - **१४ स्वर (Vowels):** अ ते औ (including ॲ and ऑ)
   - **२ स्वरादी:** अं, अः
   - **३४ व्यंजने:** क ते ळ
   - **२ विशेष संयुक्त व्यंजने:** क्ष, ज्ञ
2. **🔤 English Alphabets (A–Z & a–z)**
   - Separate **CAPITAL** and **small** tracing modes with picture associations and Indian English (`en-IN`) phonics.
3. **🔢 Numbers 1–100 & मराठी अंक १–१००**
   - Range filters (`1-20`, `21-40`, `41-60`, `61-80`, `81-100`, `All`) with guided tracing.
4. **✍️ Number Spellings (1 to 100)**
   - Trace numeral + spelling (`1` / `ONE` or `1` / `one`) with in-slate `CAPITAL` / `small` tabs and letter-by-letter audio spelling.
5. **🎈 Balloon Pop Game & 🧩 Picture Match Quiz**
   - Interactive **Tap-to-Pop** counting quiz with rising musical chimes, Marathi/English picture matching, and Number Spelling quiz.
6. **🎨 Magic Drawing Pad**
   - Freestyle slate with 11 crayon colors, 3 stroke sizes, eraser, and optional sparkle trails.
7. **🛡️ Child-Safe & COPPA Compliant**
   - Zero ads, zero in-app purchases, zero analytics, and optional local-only nickname profile (`AsyncStorage`).

---

## 📂 Project Structure & Docs

```text
├── App.js                            # Root navigator, BackHandler & profile modal
├── app.json                          # Expo & Android Play Store configuration
├── eas.json                          # EAS Build profiles (preview APK / production AAB)
├── PRIVACY_POLICY.md                 # Store Privacy Policy (COPPA / Families compliant)
├── GOOGLE_PLAY_SUBMISSION_GUIDE.md   # Step-by-step Play Console upload & form answers
├── assets/                           # App icons, feature-graphic.png & Play Store screenshots
└── src/
    ├── components/                   # DrawingCanvas, ColorPicker, CelebrationModal, ProfileModal
    ├── data/                         # englishLetters, marathiLetters (52), numbersData (1-100)
    ├── screens/                      # Home, AlphabetList, NumberList, NumberSpellings, Tracing, Games
    └── utils/                        # speech (en-IN / mr-IN), soundEffects, rewards, userProfile
```
