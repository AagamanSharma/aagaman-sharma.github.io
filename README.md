# Aagaman Sharma, portfolio

Single-page portfolio in plain HTML, CSS and JavaScript. No build step.

## Files
- `index.html`: page structure, SEO and Open Graph tags
- `projects.js`: projects and skills data (edit this to add or change content)
- `script.js`: renders projects and skills, handles the theme toggle
- `style.css`: styles for light and dark themes
- `assets/`: `favicon.svg`; add `photo.jpg` (about 800x1000) and `og.png` (1200x630)
- `robots.txt`, `sitemap.xml`, `CNAME`: SEO and custom domain files

## Before publishing
1. Add `resume.pdf` (your real resume) next to `index.html`.
2. Add `assets/photo.jpg`. Until then, initials are shown.
3. Add `assets/og.png` for link previews.
4. Add real `links` to each project in `projects.js`. Links only appear when present.
5. Check each project's status label in `projects.js`.

## Preview
Open `index.html` in VS Code with the Live Server extension, or open it in a browser.

## Deploy (only when you approve)
1. Push this folder to a GitHub repository and enable GitHub Pages (branch `main`, root).
2. In the Pages settings, set the custom domain to `aagamansharma.com.np`.
3. In Cloudflare DNS, add four `A` records for the apex domain pointing to GitHub Pages
   (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153) and a `CNAME`
   for `www` pointing to `<your-username>.github.io`. Set them to "DNS only" at first.
4. Turn on "Enforce HTTPS" once the certificate is issued.
