# MD Zobaer Hasan — Personal Portfolio

Personal portfolio website of **MD Zobaer Hasan** — Civil Engineer, AutoCAD Expert,
SketchUp 3D Designer & Web Developer from Satkhira, Bangladesh, founder of
**Zobaerio Technologies** and builder of **CivilOS AI**.

Pure HTML/CSS/JS — no build step, no framework, no dependencies (except an optional
Google Fonts stylesheet with system-font fallback). Just open `index.html` or serve
the folder with any static host.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Single-page portfolio: Home (hero), About, Skills, Projects (with category filters), Services, FAQ, Contact — plus all SEO/GEO meta and JSON-LD |
| `styles.css` | Dark-navy theme (default) + light theme via `data-theme="light"`, responsive, mobile-first; includes project-filter and FAQ styles |
| `app.js` | Dark/light toggle (saved in localStorage), mobile nav, scroll-reveal animations, active nav highlighting, project category filtering, mailto contact form, auto footer year |
| profile photo | Embedded in `index.html` as a data URI (hero avatar + favicon); social-share image uses the GitHub avatar |
| `sitemap.xml` | XML sitemap for search engines (canonical domain `https://zobaer.io/`) |
| `robots.txt` | Allows all crawlers and points to the sitemap |
| `llms.txt` | Plain-text summary of the person, brand, products, services and contact for AI search engines / LLMs (GEO) |

## Features

- Sticky navigation with active-section highlighting and a mobile menu
- Dark / light mode toggle, remembered per browser
- Scroll-reveal animations (IntersectionObserver, respects `prefers-reduced-motion`)
- Fully responsive: 1-column on phones, up to 4-column skill grids on desktop
- Project category filters: All / Platforms & Apps / Websites & Landing Pages / Civil & 3D Work
- Contact form with no backend — it opens the visitor's email app via `mailto:`

## SEO & GEO setup

Built so that searching Google or an AI search engine for "MD Zobaer Hasan",
"Zobaerio", "Zobaerio Technologies", "CivilOS AI" or his other product names
surfaces this portfolio:

- **Head meta:** keyword-rich `<title>` and ~155-character meta description,
  keywords, author, `robots: index, follow`, canonical `https://zobaer.io/`,
  geo tags (BD-KH, Satkhira) and theme-color.
- **Social cards:** Open Graph and Twitter meta with the absolute profile-image URL.
- **JSON-LD (`@graph` in `index.html`):** `Person` (with `sameAs` for GitHub,
  LinkedIn, Facebook, YouTube, Threads and the old Vercel portfolio, Satkhira
  address, `knowsAbout`, `worksFor`), `Organization` (Zobaerio Technologies),
  `WebSite`, an `ItemList` of the main products/projects, and a `FAQPage` that
  matches the visible FAQ section word for word.
- **Visible FAQ section:** six factual Q&As (who he is, CivilOS AI, Zobaerio
  Technologies, services, contact, location) written as standalone statements
  that AI search engines can quote directly.
- **`llms.txt`:** plain-text GEO summary — identity, brand, products
  (CivilOS AI, MegaMultiShop, OmniHotspot, Nexora, AnyEngine), services,
  contact details and key links.
- **`sitemap.xml` + `robots.txt`:** sitemap submitted under the canonical
  `https://zobaer.io/` domain; robots allows all crawlers.
- **Semantics:** a single `<h1>` with his name and role, descriptive alt text
  on the photo, and descriptive link text throughout.

After the custom domain is live, submit `https://zobaer.io/sitemap.xml` in
Google Search Console and Bing Webmaster Tools to speed up indexing.

## Standing rule — keep Projects current

> **Every new website/product built gets added to the Projects section.**

Whenever a new website, product or landing page is built for MD Zobaer Hasan /
Zobaerio Technologies, add a card for it to the Projects section of
`index.html` (in the right filter category), and — if it is a main product —
also add it to the JSON-LD `ItemList` in the `<head>` and to `llms.txt`.

## Deploy on GitHub Pages

1. Create a GitHub repository (for example `zobaer-io`) under the `zobaerio` account.
2. Push all files in this folder to the `main` branch, keeping the same structure
   (`index.html` at the repository root).
3. In the repository: **Settings → Pages** → Build and deployment →
   Source: **Deploy from a branch**, Branch: **main**, Folder: **/ (root)** → Save.
4. Wait a minute, then open the Pages URL shown there
   (for example `https://zobaerio.github.io/zobaer-io/`).

## Attach the custom domain zobaer.io (later)

Do this only **after** the domain is bought and its DNS can be edited — adding the
CNAME before DNS points to GitHub will break the `github.io` demo link.

1. At the domain registrar / DNS provider for `zobaer.io`, add these records:
   - Apex (`@`) **A** records pointing to GitHub Pages:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - `www` **CNAME** record pointing to `zobaerio.github.io`
2. In the repository root, add a file named `CNAME` containing exactly:
   ```
   zobaer.io
   ```
   and commit/push it.
3. In **Settings → Pages → Custom domain**, enter `zobaer.io` and Save.
4. Wait for DNS to propagate and the certificate to be issued, then tick
   **Enforce HTTPS**.

## Editing content

- Text, projects and links live directly in `index.html` — edit and push, no build.
- Colors and layout tokens are CSS variables at the top of `styles.css`
  (`:root` for dark, `html[data-theme="light"]` for light).

---

© 2026 MD Zobaer Hasan · Zobaerio Technologies
