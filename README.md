# 🌟 For Aditi - Learn & Trace (मुळाक्षरे, Alphabets & Numbers 1-100)

A cheerful, interactive mobile learning & tracing app designed especially for **4-year-old Aditi** to practice **Marathi मुळाक्षरे**, **English Alphabets**, and **Numbers up to 100** with finger tracing, speech pronunciation, crayon colors, and animated star rewards!

---

## 📱 Features

### 1. 🌺 मराठी मुळाक्षरे (स्वर व व्यंजने)
- **स्वर (Vowels)**: १३ स्वर (अ, आ, इ, ई, उ, ऊ, ऋ, ए, ऐ, ओ, औ, अं, अः)
- **व्यंजने (Consonants)**: ३६ व्यंजने (क, ख, ग, घ, ङ ... ते ज्ञ)
- **Marathi Voice Pronunciation**: Tap speaker to hear clear Marathi phonics (e.g., *"अ - अननस"*, *"क - कमळ"*).
- **Tracing Canvas**: Large guided letters with interactive finger tracing and sparkles.

### 2. 🔤 English Alphabets (A to Z)
- **Capital (A-Z) & Small (a-z)** letters with clear phonics (*"A for Apple 🍎"*, *"B for Ball ⚽"*).
- Colorful word associations with pictures and child-friendly voice support.

### 3. 🔢 Numbers 1 to 100
- **English Numbers (1 to 100)**: With number names (e.g. *Five, Twenty-One, One Hundred*) and counting items.
- **मराठी अंक (१ ते १००)**: Marathi numerals (*१, २, ३ ... १००*) and Marathi names (*एक, दोन, दहा, शंभर*).
- Convenient range selectors: `1-20`, `21-40`, `41-60`, `61-80`, `81-100`, or all `1-100`.

### 4. ✍️ Interactive Finger Tracing Canvas
- **Dotted Guide Template**: Outlined letters & numbers right underneath for guided finger tracing.
- **11 Crayon Colors**: Vibrant kid palette (Red, Orange, Yellow, Green, Sky Blue, Pink, Purple, etc.).
- **3 Crayon Sizes**: Thin, Medium, Jumbo crayon.
- **Eraser & Clear Button**: Easy error correction without frustration.
- **Live Sparkle Trails**: ⭐ ✨ Floating stars appear under her finger as she writes!
- **Celebration Modal**: Tapping *"Done! ⭐"* gives 3 stars, confetti, and spoken verbal praise (*"शाब्बास अदिती! खूप सुंदर लिहिलं!"* or *"Awesome Job Aditi!"*).

### 5. 🎨 Magic Doodle Pad
- A freeform digital drawing canvas where Aditi can practice any letter, doodle animals, or draw shapes freely.

---

## 🚀 How to Run the App

### Option A: Run Live on Your Android Phone / Tablet (Recommended)
1. Install **Expo Go** from Google Play Store on your Android phone or tablet.
2. In this project folder on your computer, run:
   ```bash
   npx expo start
   ```
3. Scan the QR code displayed in the terminal with the **Expo Go** app.
4. The app will open instantly on your phone with live reload!

### Option B: Test in Web Browser
To try it immediately on your computer:
```bash
npx expo start --web
```

### Option C: Build Standalone Android APK file
To generate an installable `.apk` file for your phone:
```bash
npx eas-cli build -p android --profile preview
```

---

## 📂 Project Structure
```
├── App.js                     # Root navigator & screen switcher
├── app.json                   # Android app configuration & metadata
├── src/
│   ├── components/
│   │   ├── DrawingCanvas.js   # Touch drawing canvas with SVG & sparkles
│   │   ├── ColorPicker.js     # Kid crayon palette & stroke sizes
│   │   └── CelebrationModal.js# Confetti & voice praise modal
│   ├── data/
│   │   ├── englishLetters.js  # A-Z data, phonics & words
│   │   ├── marathiLetters.js  # Marathi vowels & consonants
│   │   └── numbersData.js     # Numbers 1-100 (English & Marathi)
│   ├── screens/
│   │   ├── HomeScreen.js      # Main colorful dashboard
│   │   ├── AlphabetListScreen.js # Letters selector grid with tabs
│   │   ├── NumberListScreen.js   # Numbers 1-100 grid with ranges
│   │   ├── TracingScreen.js   # Big tracing practice screen with audio
│   │   └── FreeDrawScreen.js  # Freestyle drawing pad
│   └── utils/
│       └── speech.js          # Speech synthesis (Marathi mr-IN & English en-US)
```

