# SENSUS

The website is published from this repository's `main` branch using GitHub Pages.

Edit the original JavaScript and CSS files, then run `npm install` and `npm run build` before publishing. The build combines the files in their existing order, creates `site.min.js` and `site.min.css`, and updates their cache versions in `index.html`. Commit the generated files with the source changes.

`analytics.js` is loaded separately after the page opens. Visitor counts are available at `stats.html`.

Product detail images use the small inline previews in `detail-images.js`, per-product preview JSON files in `imagines/details`, and optimized WebP files. Keep these assets together when updating product imagery. Full detail images load near the viewport with at most two concurrent downloads.
