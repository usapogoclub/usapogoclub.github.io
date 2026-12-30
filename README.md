# Pogo Games Help Website

## Manage the shared header
Edit the `<template id="shared-site-header">` section in `index.html`. The `header.js` loader fetches the homepage and inserts that template into the homepage and all article pages. Keep the template ID unchanged.

Navigation links are exactly as requested and currently use `#`:
- Update Now
- Login Now
- Get Support

## Package contents
- `index.html` — homepage and master header template
- `header.js` — shared header loader
- `style.css` — shared styling
- `articles/` — 100 article pages
- `sitemap.xml` — homepage and all supplied article URLs
- `robots.txt` — crawler instructions
- `404.html` — not-found page

## Publish
Upload the contents of this package to the root of the `usapogoclub.github.io` GitHub repository. Keep the `articles/` folder in place.

Article URLs are preserved exactly as supplied. Each H1 is generated from its URL slug. Each article has title-specific metadata and original informational content. Service interfaces and account procedures can change; use current official Pogo help instructions for account-specific actions.
