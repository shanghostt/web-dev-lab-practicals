# Deploying Practical 5 (Personal Portfolio Website)

The portfolio website is organized inside `unit-5-practical/` with dedicated folders:

```text
unit-5-practical/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── profile.jpg
    ├── project-fest.svg
    ├── project-store.jpg
    └── project-calculator.svg
```

## Option 1: Deploy on Vercel
1. Go to https://vercel.com and sign in with GitHub.
2. Click **Add New → Project** and select this public repository.
3. Set **Root Directory** to `unit-5-practical`.
4. Leave Build Command empty (Framework Preset: **Other**).
5. Click **Deploy** and open the generated live URL.

## Option 2: Deploy on Netlify
1. Go to https://app.netlify.com and sign in with GitHub.
2. Click **Add new site → Import an existing project** and select this repository.
3. Set **Base directory** to `unit-5-practical` and **Publish directory** to `unit-5-practical`.
4. Leave Build Command empty.
5. Click **Deploy site** and verify the live URL.

## Option 3: GitHub Pages
1. Open your repository on GitHub → **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch** → `main` → `/ (root)` and click **Save**.
3. Your portfolio will be accessible at:
   `https://shanghostt.github.io/web-dev-lab-practicals/unit-5-practical/`
   (All five practicals will also be live under their folder names!)

## Post-Deployment Verification Checklist
- Open the live URL on desktop and mobile viewport sizes.
- Confirm the profile image and all project thumbnails load.
- Click every navigation link (`Home`, `Skills`, `Projects`, `Contact`).
- Test the mobile hamburger menu and contact form validation.
