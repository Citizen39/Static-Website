# Citizen39 website

The marketing site for Citizen39 Inc., live at <https://www.citizen39.com>.

It is plain HTML, CSS and a little JavaScript. There is no build step, no framework and no package to install: the files in this repository are exactly what gets served.

## Project layout

```
index.html                Home page (/)
services/index.html       /services/
data-health-check/index.html  /data-health-check/ (the starter offer)
about/index.html          /about/
contact/index.html        /contact/
privacy/index.html        /privacy/
terms/index.html          /terms/
cookies/index.html        /cookies/
404.html                  Page shown for unknown addresses
styles.css                All styles; colours, fonts and spacing are variables at the top
main.js                   Mobile menu toggle and Clarity click events
assets/                   Share image (og-image.png), SVG favicon, Apple touch icon
favicon.ico               Browser tab icon
robots.txt, sitemap.xml   Search engine files
staticwebapp.config.json  Azure Static Web Apps settings (404 page, trailing slashes, headers)
.github/workflows/        Deployment workflow
```

## Run it locally

You only need a simple local web server. Opening the files directly from disk will not work, because links use site-relative paths such as `/services/`.

With Python installed, run this from the repository folder:

```powershell
python -m http.server 8139
```

Then open <http://localhost:8139>.

The local server does not apply `staticwebapp.config.json`. Unknown addresses therefore show a plain server error instead of the custom 404 page, and `/services` is not redirected to `/services/`. Both work on Azure.

## Editing the site

### The header and footer appear on every page

Each page is a complete HTML file, so the top bar, header, navigation, closing call-to-action band and footer are repeated in all eight pages. **A change to any of them has to be made in every `index.html`**, plus the logo and links in `404.html`.

Search and replace across the HTML files is the quickest way to do this. Afterwards, search for the old text to confirm nothing was missed.

The current page's nav link carries `class="nav-link active"` and `aria-current="page"`. Keep that on the right page when editing the nav.

### Each page has its own SEO tags

Every page sets these in its `<head>`. Keep them accurate when page content changes:

- `<title>` and `<meta name="description">`
- `<link rel="canonical">`, the page's full address on `https://www.citizen39.com`, ending in `/`
- `og:title`, `og:description` and `og:url` for link previews

The home page also contains the `ProfessionalService` structured data (`<script type="application/ld+json">`). Update it if the phone number, service area or services change.

### Adding a new page

1. Copy an existing page folder, for example `about/`, to a new folder such as `insights/`.
2. Replace the content inside `<main>`.
3. Update the title, description, canonical link and `og:` tags.
4. Add the page to the navigation or footer in every page, if it should appear there.
5. Add its address to `sitemap.xml`.

### Writing style

The site copy uses no em dashes. Use a comma, colon, full stop or parentheses instead.

### Legal pages

Each legal page shows a "Last updated" date. Change it whenever the policy text changes, and update that page's `<lastmod>` in `sitemap.xml` to match.

The site uses Microsoft Clarity for analytics (project `zwod78y6ux`). Its tag sits in the `<head>` of every page, including `404.html`, and it is the only thing on the site that sets cookies. The Cookies Policy and Privacy Policy describe it. **If you add or remove any tool that sets cookies or collects visitor data, update both policies first**, and add a consent banner where the law requires one.

Clarity's dashboard is at <https://clarity.microsoft.com>.

`main.js` sends three Clarity custom events for leads: `phone_click`, `email_click` and `booking_click`, fired by any `tel:`, `mailto:` or Microsoft Bookings link on the site. Each also sets a `contact_link` tag with the page and area clicked, such as `/contact/ main` or `/about/ footer`. In Clarity, filter by these under Custom events and Custom tags.

### Share image

`assets/og-image.png` (1200 × 630) is the preview image shown when the site is shared on LinkedIn, Teams, X and similar. It repeats the home page headline, so replace it if the headline changes.

## Deployment

The site is hosted on Azure Static Web Apps and deployed by the GitHub Actions workflow in `.github/workflows/`.

- **Pushing to `main` deploys to the live site.** The workflow usually finishes within a few minutes. Watch it in the repository's Actions tab on GitHub.
- **Pull requests into `main` get a temporary preview environment**, which is removed when the pull request is closed. Its address is listed under Environments for the Static Web App in the Azure portal.

The workflow uploads the repository root as-is (`app_location: "/"`, no build). It needs the `AZURE_STATIC_WEB_APPS_API_TOKEN_WONDERFUL_GROUND_033045510` secret, which is already set in the repository settings.

### Azure settings (`staticwebapp.config.json`)

- `"trailingSlash": "auto"` redirects page addresses without a trailing slash (`/services`) to the version with one (`/services/`). Files such as `/styles.css` are left alone. Don't change this to `"always"`: that redirects every file too, including `robots.txt` and `sitemap.xml`.
- The `404` override serves `404.html` with a real 404 status.
- `globalHeaders` adds basic security headers to every response.

### After deploying

Check the live site quickly:

- Open the pages you changed on <https://www.citizen39.com>.
- If you added or removed a page, resubmit `https://www.citizen39.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
