# Bhumit — AVOZA editorial profile (draft)

Open `index.html` in a browser. This responsive single-page website includes scroll reveals, portrait parallax (when a photo is present), and animated editorial typography.

## To add Bhumit's real photo
The reference website `https://bhoomitep1.vercel.app/` returned a 404 during retrieval, so his image was **not** copied. The page currently uses an intentional typographic placeholder, not a simulated portrait.

1. Save the exact image you want to use as `assets/bhumit-portrait.png` (prefer a transparent PNG cutout).
2. In `index.html`, replace:

```html
<div class="portrait is-placeholder" id="portrait"><div class="placeholder"><div class="placeholder-word">BHUMIT</div><span class="placeholder-status">PORTRAIT TO BE ADDED</span></div></div>
```
with:

```html
<div class="portrait" id="portrait"><img src="assets/bhumit-portrait.png" alt="Portrait of Bhumit" /></div>
```

3. For authentic Azonix typography, add your licensed `Azonix.woff2` in `assets/`. The page uses a fallback if it's missing.

## Please verify profile content before publishing
This is an initial design and **proposed copy**, not a verified biography. The source site could not be loaded. Confirm his full name, formal role at AVOZA, education, work history, and technical strengths. No experience counts, client results, certifications, or degree claims have been invented.

## Design
Palette: off-white `#FAFAF8`, ink `#101011`, AVOZA red `#690002`. Responsive desktop/mobile. Pure HTML/CSS/JS with no framework or build requirement.
