# ChordVault — Marketing Site

Static marketing website for **ChordVault** (`com.chordvault.app`), the offline guitar chord finder for Android. Dark theme, gold `#FFB300` + radium green `#4ADE80`, no build step.

## Pages

- `index.html` — Home (hero, features, workflow, benefits, screenshots, FAQ, CTA)
- `whats-new.html` — searchable changelog timeline
- `privacy.html` — Privacy Policy (on-device data, AdMob disclosure)
- `terms.html` — Terms of Service (free, ad-supported, rewarded ad-free minutes)

## Preview locally

```
python -m http.server 8080
```

Then open http://localhost:8080/.

## Things to swap later

- **Play Store URL** — currently the placeholder `https://play.google.com/store/apps/details?id=com.chordvault.app`; replace everywhere once the app is live (search for `details?id=`).
- **Screenshots** — `assets/app-1.jpg` is the current home-screen capture; add `app-2.jpg`, `app-3.jpg`… as new `<figure class="shot">` entries in the carousel and swap the `behind` phones in the hero.
- **New releases** — copy an `<article class="release">` block in `whats-new.html`.

## Deploy

GitHub Pages via `.github/workflows/pages.yml` (deploys repo root on every push to `main`). Enable Pages with build type **GitHub Actions** in repo settings.
