# Link-In-Bio

Single-file personal link hub for @swaram888. Live at https://swaramkal.github.io/Link-In-Bio/

## Edit
Everything configurable is in `SITE_CONFIG` near the top of the `<script>` in `index.html`
(email, photo, availability, UTM, links). `contactEmail` is empty on purpose.

## Add the images (optional, not included)
- `profile.jpg` (square, about 400x400). Then set `photo: "profile.jpg"` in SITE_CONFIG.
- `og-preview.png` (1200x630). Link previews stay blank until this file exists.

## Deploy from Termux
```bash
pkg install git -y
git config --global user.name "swaramkal"
git config --global user.email "YOUR_GITHUB_EMAIL"
cd ~/storage/downloads/Link-In-Bio      # folder with index.html
git init -b main
git add .
git commit -m "Launch link-in-bio"
git remote add origin https://github.com/swaramkal/Link-In-Bio.git
git push -u origin main                  # use a personal access token as password
```
Create the empty repo `Link-In-Bio` on GitHub first.

## GitHub Pages
Repo > Settings > Pages > Source: Deploy from a branch > Branch: `main`, folder `/ (root)` > Save.
The site goes live in 1-2 minutes at the URL above.

## Test checklist
All six links, Copy Link, Save Contact (.vcf), Share Card, QR Pass (scan it with another phone),
Instagram in-app banner (open the link from your Instagram bio), Back button closing the QR pass.
