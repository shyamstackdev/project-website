# Ghanashyam Budhathoki — Developer Portfolio

A dark, editorial-style personal portfolio website showcasing the full-stack and mobile engineering work of **Ghanashyam Budhathoki** — built with semantic HTML5, Tailwind CSS, custom CSS animations, and vanilla JavaScript with zero build step required.

[![Website](https://img.shields.io/badge/Website-ghanashyambudhathoki.com.np-C9A84C?style=flat-square)](https://www.ghanashyambudhathoki.com.np/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

---

## Features

- **Editorial Magazine Aesthetic** — Dark charcoal (`#0F0F0F`) palette paired with muted gold (`#C9A84C`) accents, Playfair Display serif headings, Inter body copy, and JetBrains Mono metadata.
- **Dynamic Project Showcase** — Data-driven rendering from `js/main.js` with category filtering (`All`, `Mobile`, `Web`, `Full-Stack`), live search by title or technology, status badges (`Live`, `Coming Soon`, etc.), and Play Store / live links.
- **Personalized Visitor Experience** — First-time visitor welcome dialog that remembers the visitor's name via `localStorage` and greets returning guests directly in the hero section.
- **Exit-Intent Recommendation Modal** — Subtle recommendation prompt on desktop exit intent and mobile scroll cues, with accessible focus management and keyboard (`Escape`) dismissal.
- **Live Nepal Time (NPT)** — Real-time UTC+5:45 (`Asia/Kathmandu`) clock in the contact section.
- **Smooth Scroll & Motion** — Intersection Observer reveal animations, active navigation section tracking, animated hamburger mobile menu, and back-to-top button.
- **SEO & Metadata Ready** — Open Graph tags, Twitter Cards, canonical link, `robots.txt`, `sitemap.xml`, and JSON-LD `Person` structured data.
- **Responsive Design** — Fully adapted across mobile, tablet, and desktop viewports.

---

## Featured Projects

| # | Project | Category | Status | Description |
|---|---------|----------|--------|-------------|
| 01 | **Byapari OS** | Full-Stack | Live | All-in-one business management platform for sales, billing, inventory, finance, CRM, and analytics. |
| 02 | **Growlly** | Mobile | Live | Habit, goal, and milestone tracking app with daily routines and focus timer. |
| 03 | **Recipe Mix** | Mobile | Live | Recipe discovery app with smart ingredient search and an AI-powered Food Coach. |
| 04 | **School Website** | Web | Live | Responsive institutional website for Shree Tribeni Secondary School. |
| 05 | **Tribeni School** | Full-Stack | Coming Soon | Role-based school management app with teacher-parent chat and offline attendance sync. |
| 06 | **Guff Sansar** | Mobile | Live | Anonymous social networking platform with community rooms, AI companion, and private journal. |

---

## Project Structure

```text
project-website/
├── css/
│   └── styles.css          # Editorial theme tokens, animations, and custom component styles
├── images/
│   ├── profile.jpg         # About section portrait
│   ├── tech-cat-avatar.png # Site navigation and footer mark
│   ├── technology-background.jpg
│   ├── workspace-background.jpg
│   └── tech-logos/         # SVG icons for the skills tag cloud (Flutter, React, Node.js, etc.)
├── js/
│   └── main.js             # Projects data, filtering, search, navigation, dialogs, and NPT clock
├── favicon.ico
├── favicon.svg
├── index.html              # Main single-page application markup and SEO metadata
├── robots.txt              # Search engine crawling rules
├── sitemap.xml             # XML sitemap for indexing
└── README.md
```

---

## Getting Started

No package installation or build process is required.

### Option 1: Open directly
Clone the repository and open `index.html` in any modern browser:

```bash
git clone https://github.com/shyamstackdev/project-website.git
cd project-website
```

### Option 2: Run with a local server (recommended)
Using a local server ensures smooth asset loading and consistent browser behavior:

```bash
# Using Python
python -m http.server 8000

# Or using Node.js (npx)
npx serve .
```

Then visit `http://localhost:8000`.

---

## Customization

- **Projects:** Edit the `projectsData` array in [`js/main.js`](js/main.js) to add, update, or remove projects, categories, status badges, and links.
- **Profile & Copy:** Update headings, bio paragraphs, experience timeline, skills, and contact links in [`index.html`](index.html).
- **Theme & Colors:** Adjust custom palette variables, typography, and motion rules in [`css/styles.css`](css/styles.css) and the Tailwind Play CDN config inside `index.html`.
- **SEO & Social Previews:** Update meta tags, canonical URL, and JSON-LD `sameAs` links in `index.html`, plus [`sitemap.xml`](sitemap.xml) and [`robots.txt`](robots.txt).

---

## Tech Stack

- **Markup:** HTML5 (semantic landmarks, ARIA attributes)
- **Styling:** Tailwind CSS (Play CDN) + Custom CSS3
- **Scripting:** Vanilla JavaScript (ES6+, Intersection Observer, `Intl.DateTimeFormat`, `localStorage`)
- **Typography:** [Playfair Display](https://fonts.google.com/specimen/Playfair+Display), [Inter](https://fonts.google.com/specimen/Inter), and [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)

---

## Deployment

This site is purely static and can be deployed directly to any static host:

- **GitHub Pages:** Go to **Settings → Pages**, select the `main` branch and `/ (root)` folder, then save.
- **Vercel / Netlify:** Import the repository with no build command and `.` as the publish directory.

---

## Contact

- **Website:** [ghanashyambudhathoki.com.np](https://www.ghanashyambudhathoki.com.np/)
- **Email:** [ghanashyambudhathokiofficial@gmail.com](mailto:ghanashyambudhathokiofficial@gmail.com)
- **Instagram:** [@ghanashyam.budhathoki_](https://www.instagram.com/ghanashyam.budhathoki_/)
- **GitHub:** [@shyamstackdev](https://github.com/shyamstackdev)

---

## License

&copy; Ghanashyam Budhathoki. All rights reserved.
