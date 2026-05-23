# Bible Study App Deployment Guide

This project is a custom static React app. It is not Vite and it is not Create React App.

For Vercel, use:

- Framework preset: Other
- Build command: `npm run build`
- Publish/output directory: `dist`

The app works fully in the browser. It does not need a backend, login, database, or API.

## What Gets Deployed

The production build copies these files into `dist/`:

- `index.html`
- `src/`
- `vendor/`

The scripture database is included in `src/scriptureDatabase.js`, so scripture modals continue to work offline after deployment. Student answers and lesson progress are saved in the visitor's browser with `localStorage`.

## Local Build Check

Run:

```bash
npm run build
```

Optional local production preview:

```bash
npm run preview
```

Then open:

```text
http://127.0.0.1:4173/
```

## Push To GitHub

1. Create a new repository on GitHub.
2. In this project folder, initialize Git if needed:

```bash
git init
git add .
git commit -m "Prepare Bible study app for deployment"
```

3. Connect your local project to the GitHub repository:

```bash
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
git push -u origin main
```

Replace `YOUR-USERNAME` and `YOUR-REPO-NAME` with your real GitHub account and repository name.

## Import Into Vercel

1. Go to `https://vercel.com`.
2. Choose `Add New...` then `Project`.
3. Import the GitHub repository.
4. Use these settings:

```text
Framework Preset: Other
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

The included `vercel.json` already sets the build command and output directory, but it is still good to confirm them in the Vercel project settings.

## Deploy

1. Click `Deploy` in Vercel.
2. After deployment finishes, open the public Vercel URL.
3. Test these items:

- Start the lesson.
- Open scripture chips such as `Acts 2:38` and `Acts 4:12`.
- Type a reflection answer.
- Refresh the page and confirm the answer remains saved.
- Check the app on a phone-sized screen.

## Notes For Public Sharing

- The app is static and safe to share by URL.
- Each visitor's answers stay on their own device through browser `localStorage`.
- No student data is sent to a server.
- Scripture text is loaded from the local `scriptureDatabase.js` file.
