# ceriwade.com

Ceri Wade's one-page website. It is plain HTML, CSS and JavaScript, with nothing to build or install.

| Path | What it is |
| --- | --- |
| `index.html` | All the page content, plus the details search engines read |
| `css/style.css` | All the styling |
| `js/hero.js` | The moving foliage behind the header |
| `js/gallery.js` | Opens gallery photos larger |
| `js/fade.js` | Fades content in on scroll |
| `js/contact.js` | Sends the contact form |
| `images/` | Photos and background textures |
| `robots.txt`, `sitemap.xml`, `favicon.svg` | For search engines and browser tabs. These stay at the top level. |
| `CNAME` | Connects the site to ceriwade.com. Do not move or delete it. |

## Preview locally

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open http://localhost:8000. The contact form is live even in a local preview, so a test enquiry really is sent.

## Publish

GitHub Pages publishes the `main` branch, so merging to `main` updates the live site within a few minutes.

If Ceri's roles or awards change, update both the page text and the structured data near the top of `index.html`.
