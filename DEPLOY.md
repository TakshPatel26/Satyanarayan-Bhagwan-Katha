# Deploying to GitHub Pages

This site deploys automatically to GitHub Pages via
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) on every push to `main`.

## First-time deployment

### 1. Create the repository on GitHub

- Go to **github.com** → **New repository**
- Name: `Satyanarayan-Bhagwan-Katha`
  (GitHub does not allow spaces in repo names — use hyphens)
- Visibility: **Public** (required for Pages on a free plan)
- Do **not** add a README (avoids a conflicting first commit)
- Click **Create repository**

### 2. Push the code

```bash
git remote add origin https://github.com/<YOUR-USERNAME>/Satyanarayan-Bhagwan-Katha.git
git push -u origin main
```

> Replace `<YOUR-USERNAME>` with your GitHub username.

### 3. Enable GitHub Pages

- Repo → **Settings** → **Pages**
- Under **Build and deployment** → **Source**, choose **GitHub Actions**

The workflow builds `dist/` on GitHub's servers and publishes it. No build output is
committed to the repo — `dist/` is gitignored on purpose.

### 4. Get your URL

Site goes live at:

```
https://<YOUR-USERNAME>.github.io/Satyanarayan-Bhagwan-Katha/
```

The exact URL also appears at the top of the Actions run summary. First run takes
1–2 minutes.

## Updating the site

Edit files, then:

```bash
git add .
git commit -m "describe the change"
git push
```

GitHub rebuilds and republishes automatically.

## Notes

- **Images are relative** (`images/...`, not `/images/...`) so they resolve correctly
  when the site is served from a sub-path like `/Satyanarayan-Bhagwan-Katha/`.
- **All assets are local.** The invitation card lives in `public/images/invitation-card.jpg`
  — no external or temporary URLs.
- If images look missing after the first deploy, hard-refresh:
  `Ctrl+Shift+R` (Windows/Linux) or `Cmd+Shift+R` (macOS).
- If the page loads but is unstyled, check that Pages source is set to
  **GitHub Actions** (step 3), then re-run the workflow from the Actions tab.
