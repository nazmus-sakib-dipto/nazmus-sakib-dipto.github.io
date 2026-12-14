# My portfolio

A one-page portfolio and resume, built with plain HTML, CSS and JavaScript (no frameworks).
Live at: https://nazmus-sakib-dipto.github.io

## Files
- `index.html` — all the content. All the text you might want to change is here.
- `style.css` — design, mobile layout, and print styles (the page prints as a resume).
- `script.js` — the "Save as PDF" button and footer year.

## Publish on GitHub Pages
1. Create a new public repository named **`nazmus-sakib-dipto.github.io`** (use your real GitHub username).
2. Upload `index.html`, `style.css`, `script.js` and this `README.md` (Add file → Upload files → Commit).
3. Go to **Settings → Pages**. Under "Build and deployment", set Source to **Deploy from a branch**, branch **main**, folder **/ (root)**. Save.
4. Wait 1–2 minutes, then open `https://nazmus-sakib-dipto.github.io`.

Or with Git:
```bash
git init
git add .
git commit -m "Add portfolio site"
git branch -M main
git remote add origin https://github.com/nazmus-sakib-dipto/nazmus-sakib-dipto.github.io.git
git push -u origin main
```

## Get a PDF resume
Open the site → click **Save as PDF** → pick "Save as PDF" as the printer.
