# Kindle Organizer — landing page

Static download/landing page for [Kindle Organizer](https://github.com/gfoiani/kindle-organizer),
served on GitHub Pages. Pure HTML/CSS/JS — no build step.

- `index.html` — the page
- `styles.css` — dark theme matching the app (#1a1a2e + indigo)
- `main.js` — fetches the latest GitHub release and fills the per-OS download buttons
- `.nojekyll` — serve files as-is (skip Jekyll)

## Prerequisite

The download buttons read the latest release via the public GitHub API and link to its
assets, so **the app repo `gfoiani/kindle-organizer` must be public**. (The Homebrew
install block also requires the tap repo `gfoiani/homebrew-kindle-organizer` to be public.)
If a repo is private, the API call 404s and the buttons fall back to linking the releases page.

## Preview locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy to GitHub Pages

```bash
git init -b main
git add .
git commit -m "landing page"
git remote add origin git@github.com:gfoiani/kindle-organizer-site.git
git push -u origin main
```

Then on GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch →
Branch: `main` / `/ (root)`**. The site goes live at
`https://gfoiani.github.io/kindle-organizer-site/`.

### Custom domain (optional)

Add a `CNAME` file containing your domain (e.g. `kindle.fancypixel.it`) and point a DNS
`CNAME` record at `gfoiani.github.io`, then set the domain under Settings → Pages.

## Add a screenshot

Drop an image at `screenshots/library.png` and replace the `.shot` placeholder in
`index.html` with `<img src="screenshots/library.png" alt="Kindle Organizer" />`.
