# Elaigwu Samuel — Portfolio

A lightweight, responsive personal portfolio built with semantic HTML, CSS and vanilla JavaScript modules.

## Run locally

Because the JavaScript uses browser modules, serve the project through a local HTTP server rather than opening `index.html` directly.

```sh
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## Editing content

Portfolio data lives in `data/portfolio.js`. Add projects only after confirming their repository, description, status and links. A project is rendered only when `verified: true`; its repository/demo links are optional. Journey entries are hidden until configured.

## Before public launch

The current canonical host is an intentional `example.com` placeholder. Once the production HTTPS domain is known, replace it in `index.html` (canonical link, `og:url`, and Person structured-data `url`), `robots.txt` (Sitemap URL), and `sitemap.xml` (page URL). Keep the same exact origin in every reference.

No social preview image is configured yet. Add a publicly accessible preview image and its `og:image`/`twitter:image` metadata before expecting a large-image share card. The existing Twitter metadata uses a summary card without an image.

Technology status labels are editable in the same file. The current entries reflect the supplied technology list and are marked as actively used or currently learning; adjust them to match current experience.

## Deployment

### GitHub Pages

Push the repository to GitHub, then enable Pages in the repository settings and choose the deployment branch/folder. The site is static and needs no build step.

### Vercel

Import the GitHub repository into Vercel. Select the static site preset (or “Other”), leave the build command empty, and set the output directory to `.`. Add the intended custom domain in project settings, then update the canonical/structured-data URL, Open Graph URL, robots sitemap URL, and sitemap page URL to that exact HTTPS origin.

## Structure

```text
index.html
css/          styles.css, responsive.css, animations.css
js/           main.js, navigation.js, interactions.js
data/         portfolio.js
assets/       images/projects/, images/profile/, icons/
favicon.svg
robots.txt
sitemap.xml
```

No third-party JavaScript dependencies or build pipeline are required. Google Fonts are loaded remotely with system fallbacks.
