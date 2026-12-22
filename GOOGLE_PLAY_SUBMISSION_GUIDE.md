# Google Play Store Submission Guide — Magic Slate - Learn & Trace

This checklist covers everything required to publish **Magic Slate - Learn & Trace** (`com.anant.foraditi`, v1.0.7 / versionCode 8) on Google Play Console, including **Designed for Families** compliance.

---

## 1. Host Your Privacy Policy URL (Required)
Google Play requires a publicly accessible `https://` URL for your Privacy Policy (both in Store Listing and Data Safety).
- Use the updated [`PRIVACY_POLICY.md`](./PRIVACY_POLICY.md) in this repo.
- Easiest free hosting options:
  1. **GitHub Pages** (e.g., `https://<username>.github.io/magic-slate/privacy-policy`)
  2. **Google Sites** (copy-paste the text of `PRIVACY_POLICY.md` and publish)

---

## 2. Store Listing Copy (Ready to Copy-Paste)

- **App Name (30 chars max):** `Magic Slate - Learn & Trace` *(27 chars)*
- **Short Description (80 chars max):**
  `Learn & trace Marathi (52 letters), English A-Z, 1-100 & spellings. Ad-free!` *(77 chars)*
- **Category:** Education
- **Tags:** Early Learning, Educational, Language Learning, Kids & Family
- **Contact Email:** `anantwagh24@gmail.com`

### Full Description (4000 chars max):
```text
Turn your phone or tablet into a joyful, 100% ad-free digital learning slate for kids from Kindergarten to 4th Standard!

Magic Slate - Learn & Trace helps young learners master Marathi Mulakshare, English Alphabets, Numbers 1 to 100, and Number Spellings with guided finger tracing, Indian English & Marathi audio pronunciation, and playful quizzes.

🌟 WHAT KIDS CAN LEARN & PRACTICE:

🌺 मराठी मुळाक्षरे (Updated 52-Letter Varnamala)
• Complete 14 Vowels (स्वर - अ ते औ, including ॲ and ऑ), 2 Swaradi (अं, अः), 34 Consonants (क ते ळ), and 2 Compound Consonants (क्ष, ज्ञ).
• Tap any letter to trace with colorful crayons and hear clear Marathi phonics.

🔤 English Alphabets (A–Z & a–z)
• Practice both CAPITAL (A–Z) and small (a–z) letters with picture associations and clear Indian English phonics.

🔢 Numbers 1 to 100 & मराठी अंक १ ते १००
• Trace and count from 1 to 100 in both English and Marathi numerals with range filters (1-20, 21-40, etc.).

✍️ Number Spellings (1 to 100)
• Master number spellings from ONE to ONE HUNDRED in both CAPITAL (ONE) and small (one) formats with letter-by-letter audio spelling.

🎈 Fun Learning Games & Quizzes
• Balloon Pop Game: Pop the matching letter or number balloon!
• Picture Match & Tap-to-Pop Counting Quiz: Match Marathi & English pictures, count flowers/balloons one-by-one with popping sound effects, and test number spellings!

🎨 Magic Drawing Pad
• Freestyle crayon slate with 11 vibrant colors, 3 brush sizes, eraser, and optional sparkle trails.

🛡️ 100% CHILD-SAFE & AD-FREE
• Zero advertisements, zero pop-ups, zero in-app purchases.
• Works completely offline — no login or personal data required.
```

---

## 3. App Content & Families Policy Answers (Play Console → App Content)

1. **Privacy Policy:** Paste your hosted `https://` Privacy Policy URL.
2. **Ads:** Select **"No, my app does not contain ads."**
3. **App Access:** Select **"All functionality in my app is available without special access."**
4. **Target Audience & Content:**
   - **Target age group:** `5 and under`, `6–8`, `9–12` (or `5 and under` + `6–8` for KG–4th).
   - **Designed for Families / Appeal to children:** `Yes`.
   - **Neutral age screen / Personal info:** Explain that the optional nickname selector defaults to `"Little Champ"`, has a `Skip` button, and stores data 100% locally via `AsyncStorage` without any network transmission.
5. **Data Safety Form:**
   - *"Does your app collect or share any of the required user data types?"* → **No**.
   - Confirm: No user data is collected off-device or shared with third parties.
6. **Content Rating (IARC):**
   - Select **Reference, News, or Educational** (or Utility/Educational).
   - Answer **No** to violence, fear, sexuality, gambling, user-generated sharing, and location sharing → Receives **Rated for 3+ / Everyone**.
7. **Financial Features / Government Apps / Health:** Select **No / Not applicable**.

---

## 4. Upload & Testing Steps in Play Console

1. Upload the `.aab` file built via EAS (`production` profile) in **Testing → Closed testing** (or **Internal testing** first to verify on your own phone).
2. **Important for new personal Play Console accounts:** Google requires **at least 12 testers opted in for 14 continuous days** in Closed Testing before unlocking **Apply for Production**.
3. Upload graphic assets from `assets/`:
   - App icon (`512×512`): `assets/playstore-icon.png`
   - Feature graphic (`1024×500`): `assets/feature-graphic.png`
   - Phone screenshots (`1080×1920`): `assets/screenshots/*.png` (also upload them under 7-inch & 10-inch tablet screenshots or capture tablet variants if prompted).
