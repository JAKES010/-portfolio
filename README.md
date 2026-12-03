# Elaigwu Samuel — Portfolio

A lightweight, responsive personal portfolio built with semantic HTML, CSS and vanilla JavaScript modules.

## Run locally

Because the JavaScript uses browser modules, serve the project through a local HTTP server rather than opening `index.html` directly.

```sh
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## Editing content

Portfolio data lives in `data/portfolio.js`. Add projects only after confirming their repository, description, status and links. A project is rendered only when `verified: true`; its repository/demo links are optional. Journey entries are hidden until configured. Replace the `example.com` canonical URL, sitemap and robots sitemap URL when a production domain is chosen.

Technology status labels are editable in the same file. The current entries reflect the supplied technology list and are marked as actively used or currently learning; adjust them to match current experience.

## Deployment

### GitHub Pages

Push the repository to GitHub, then enable Pages in the repository settings and choose the deployment branch/folder. The site is static and needs no build step.

### Vercel

Import the GitHub repository into Vercel. Select the static site preset (or “Other”), leave the build command empty, and set the output directory to `.`. Add the intended custom domain in project settings and update canonical and sitemap URLs.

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
