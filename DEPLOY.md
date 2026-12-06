# Deploying to GitHub Pages

This is a Vite + React site. The GitHub Actions workflow at
`.github/workflows/deploy.yml` builds and publishes `dist/` whenever code is pushed
to `main` (or when manually started from the Actions tab).

## Enable Pages once

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Push a change to `main`, or start **Deploy to GitHub Pages** from the Actions tab.
4. The published URL appears in the workflow run and under **Settings → Pages**.

## Run locally

```bash
npm ci
npm run dev
```

Before publishing, run:

```bash
npm run typecheck
npm run build
```

Event details are centralized in `content.js`. Images are imported from the repository
root, so Vite fingerprints them and bundles them into the single-file HTML build. Keep
the source images next to `content.js` unless you update those imports.
