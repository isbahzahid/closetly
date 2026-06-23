# Closetly — Digital Wardrobe & Outfit Builder

A soft, Pinterest-style wardrobe app built with React, Firebase (Auth + Firestore), and Cloudinary (image hosting).

## Features
- Email/password and Google sign-in (Firebase Auth)
- Add clothing items with photo upload (via Cloudinary), category, color, season, occasion
- Pinterest-style closet grid with filters (category / season / occasion)
- Outfit Builder — pick one item per category and preview the combo
- Save favourite outfits, view them later
- Everything persists per-user in Firestore; photos hosted on Cloudinary

---

## Setup & Run Locally

### 1. Install Node.js
Download from https://nodejs.org (LTS version) if you don't have it.

### 2. Create a Firebase project (Auth + Database)
1. Go to https://console.firebase.google.com
2. Click **Add project** → name it (e.g. "closetly") → continue through setup (Analytics optional)
3. Click the **Web** icon (`</>`) to add a web app → register it (skip Hosting)
4. Copy the config values shown (apiKey, authDomain, projectId, storageBucket, messagingSenderId, appId)

### 3. Enable Authentication
1. Firebase Console → **Authentication** → **Get started**
2. Click **Email/Password** → toggle **Enable** → Save
3. Click **Google** → toggle **Enable** → pick a support email → Save

### 4. Enable Firestore Database
1. Go to **Firestore Database** → **Create database**
2. Choose **Production mode** → pick any location → Enable
3. Go to the **Rules** tab → delete existing content → paste in the contents of `firestore.rules` (included in this project) → **Publish**

### 5. Set up Cloudinary (for photo uploads — no card required)
1. Go to https://cloudinary.com and sign up for a free account
2. On your Cloudinary dashboard, copy your **Cloud Name** (shown near the top)
3. Go to **Settings** (gear icon) → **Upload** tab
4. Scroll to **Upload presets** → click **Add upload preset**
5. Set **Signing Mode** to **Unsigned**
6. (Optional) Give it a name like `closetly_uploads`, or leave the auto-generated name
7. Click **Save**
8. Copy the preset name — you'll need it in Step 6

### 6. Add your config to `.env`
Open the `.env` file in VS Code and fill in:
```
REACT_APP_FIREBASE_API_KEY=AIza...
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=123456789
REACT_APP_FIREBASE_APP_ID=1:123456789:web:abcdef

REACT_APP_CLOUDINARY_CLOUD_NAME=your_cloud_name
REACT_APP_CLOUDINARY_UPLOAD_PRESET=your_upload_preset
```

> Note: `REACT_APP_FIREBASE_STORAGE_BUCKET` is still part of the Firebase config object but isn't actively used since images go through Cloudinary — leave it as-is from your Firebase config.

### 7. Install dependencies
```bash
npm install
```

### 8. Run the app
```bash
npm start
```
Opens at **http://localhost:3000**

> Note: If using Google sign-in locally, make sure `localhost` is listed under **Authentication → Settings → Authorized domains** (it's usually there by default).

---

## How to use
1. Sign up / sign in
2. Click **+ Add Item** → upload a photo, pick category/color/season/occasion → Add Item
3. Use the sidebar filters to browse your closet by category, season, or occasion
4. Go to **Outfit Builder** → pick one item per category → name it → **Save Outfit**
5. View all saved looks under **Saved Outfits**

---

## Build for Production
```bash
npm run build
```

## Deploy to Vercel
1. Push to GitHub
2. Import the repo on https://vercel.com
3. Add all environment variables from `.env` in Vercel project settings (6 Firebase + 2 Cloudinary)
4. After deploying, add your `*.vercel.app` domain to **Firebase → Authentication → Settings → Authorized domains** (required for Google sign-in in production)
5. Deploy
