# Swaramkal Kintali – Link in Bio

Plain HTML + CSS + JS. No libraries, no build step.

## Edit
- All text, links and email: `public/config.js`
- Profile photo: save a square image as `public/assets/profile.jpg`
- Colors: variables at the top of `public/styles.css`

## Deploy to Firebase (Android Termux)

Step 1 – tools (once)
    pkg install nodejs unzip -y
    npm install -g firebase-tools
    firebase login --no-localhost

Step 2 – check your existing projects and sites (nothing is changed)
    cd swaram-link-in-bio
    firebase projects:list
    firebase hosting:sites:list --project YOUR_PROJECT_ID

Step 3 – deploy
    If the site `swaramkal` is not listed yet, create it first:
    firebase hosting:sites:create swaramkal --project YOUR_PROJECT_ID
    firebase deploy --only hosting:swaramkal --project YOUR_PROJECT_ID

Why this is safe: `firebase.json` only targets the site `swaramkal`,
so other sites (like adzumex) in the same project are never touched.
There is no `.firebaserc` on purpose; you pass the project explicitly.
