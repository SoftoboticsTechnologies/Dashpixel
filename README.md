# DASHPixels Online Services LLP — website

A fast, fully static, multi-page website: plain HTML, CSS and vanilla JavaScript. There is no build step, no backend, no npm packages and no external runtime dependencies (no web fonts, CDNs or analytics).

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `about-us.html` | About Us |
| `printlogo.html` | Print Logo: scanner setup and printer services |
| `smart-pc-cleaner.html` | Smart PC Cleaner 9.25 |
| `smart-printer-setup.html` | Smart Printer Setup 9.25 |
| `driver-updater-pro.html` | Driver Updater Pro 9.25 product page |
| `download-driverupdaterpro.html` | Driver Updater Pro step 2: choose a Windows version |
| `driverupdaterpro-plans.html` | Driver Updater Pro step 3: choose a 1-, 2- or 5-year plan, then Request Download |
| `support.html` | Support center, troubleshooting categories, searchable FAQs |
| `contact-us.html` | Contact details and contact form |
| `404.html` | Not-found page (GitHub Pages serves it automatically) |

## Folder structure

```
├── *.html                    pages
├── robots.txt
├── assets/
│   ├── css/
│   │   ├── style.css         design tokens, base, layout, header, footer
│   │   ├── components.css    buttons, cards, FAQ, forms, testimonials, ...
│   │   └── responsive.css    breakpoints (1180 / 1024 / 768 / 520 px)
│   ├── js/
│   │   ├── site-config.js    ← contact details and download links (edit this)
│   │   ├── navigation.js     sticky header, mobile menu, Products dropdown
│   │   └── main.js           contact/download wiring, scroll reveal, FAQ search, contact form
│   └── images/
│       ├── logo.png                 original stacked logo (transparent)
│       ├── logo-horizontal.png      header and footer lockup
│       ├── logo-mark.png            icon only
│       ├── favicon.png, apple-touch-icon.png, og-image.jpg
│       ├── banners/  products/  company/   SVG illustrations
│       └── products/driver-updater-pro/box.svg   product box artwork
└── .github/workflows/deploy.yml     GitHub Pages deployment
```

## Before going live: fill in `assets/js/site-config.js`

Contact details and download links live in **one file**. Every page reads it.

```js
window.DASHPIXELS_CONFIG = {
  phone: "",       // shown in header, footer, support and contact pages
  phoneHref: "",   // optional dialable form for tel: links
  email: "",       // also switches the contact form on
  address: "",
  chatUrl: "",     // shows the "Live chat" options when set
  downloads: { smartPcCleaner: "", driverUpdaterPro: "", smartPrinterSetup: "", scanner: "" }
};
```

While a value is empty, the site behaves honestly:

- **Phone, email and address** show *"To be confirmed"*. The header phone and the live-chat options are hidden.
- **Download buttons** read *"Request download"* and open the contact form with the product pre-selected. Add an installer URL and they become direct *"Download now"* links.
- **Contact form:** with no `email` set, a notice explains that submission is not connected, and submitting tells the visitor their message was **not** sent. With `email` set, submitting opens the visitor's email app with the message pre-filled (`mailto:`). Nothing is sent silently.

To collect form submissions without an email app, connect a form service (for example Formspree or Basin). Point the `<form id="contact-form">` `action` at it and remove the `mailto` handler in `main.js`.

## Driver Updater Pro download flow

`driver-updater-pro.html` → **Download Now** → `download-driverupdaterpro.html` → pick Windows 11/10/8/7 (`?os=windows-11`)
→ `driverupdaterpro-plans.html` → pick a plan → **Request Download** →
`contact-us.html?product=driver-updater-pro&topic=download&plan=1-year&os=windows-11#contact-form`.

The contact page preselects the product, fills the subject, shows the chosen plan and a short context message.
Only the values `1-year`, `2-years`, `5-years` and `windows-11/10/8/7` are accepted from the URL.
No price is calculated and no payment is taken: the plans page summary is informational.

## Editing shared parts

The header and footer are repeated in each HTML file, so every page works without JavaScript and loads in one request. To change a navigation link or footer text, make the same edit in all eleven `.html` files (search and replace works well).

## Local preview

Open `index.html` directly in a browser, or serve the folder:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Deploying to GitHub Pages

1. Create a GitHub repository and push this folder to the `main` branch.
2. In the repository, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml`. It copies the HTML files, `robots.txt` and `assets/` into the published site; `README.md` and `.github/` are not published.

All asset and page links are relative, so the site works both as a project site (`https://<user>.github.io/<repo>/`) and on a custom domain.

## SEO notes

Each page has a unique title, meta description, Open Graph tags, one `h1` and descriptive image `alt` text. Once the final domain is known:

- change `og:image` in each page to an absolute URL (for example `https://your-domain.com/assets/images/og-image.jpg`), which some social networks require;
- optionally add a `sitemap.xml` and a `<link rel="canonical">` per page.

## Content notes

- Business, product and support copy is based on the reference site, rewritten for DASHPixels. Pricing was not carried over.
- Testimonials are reused from the reference site. Where a quote named the previous company, the name is replaced with **[DASHPixels]** in square brackets, and a note below the testimonials says so.
- The site has no Privacy Policy, Terms, Cookie Policy or EULA pages yet. Add them before taking payments or collecting personal data, then link them from the footer.
