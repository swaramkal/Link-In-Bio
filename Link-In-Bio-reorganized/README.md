# Link-In-Bio

Personal digital identity website for Swaramkal Kintali.

## Structure

- `index.html` — semantic page markup and metadata
- `css/variables.css` — theme tokens and typography variables
- `css/style.css` — layout and component styling
- `css/animations.css` — keyframes and entrance animations
- `css/responsive.css` — responsive and reduced-motion rules
- `js/config.js` — editable profile and link configuration
- `js/main.js` — profile rendering and page interactions
- `js/background.js` — animated constellation canvas
- `assets/images/` — optional profile and social-preview images
- `assets/icons/` — optional standalone icons

## Customize

Edit `js/config.js` to change the name, username, bio, location, social URLs, contact email, availability, theme, and tracking parameters.

The profile photo is currently empty in the original source. To add one, place an image in `assets/images/` and set `photo` in `js/config.js` to `assets/images/profile.jpg`.

## Deploy

This is a static site and works with GitHub Pages. Keep the repository's existing Pages source/branch settings. Upload the contents of this folder to the repository root.

No build step or package installation is required.
