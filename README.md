# Layan Moyura — Portfolio Site

Personal single-page portfolio website for **Layan Moyura**, Full Stack Software Engineer & AI Developer.

**Live site:** https://layanmoyura.github.io/portfolio-site/

## Overview

A static two-column portfolio built with plain HTML, CSS, and JavaScript (no bundler or build step required) and hosted on GitHub Pages. It pairs a sticky profile sidebar with a scrollable main feed featuring a warm-graphite dark theme (`#12110f` / `#181614`), hairline borders, `Inter` + `JetBrains Mono` typography, and a crimson accent (`#e03e4d`).

## Sections

- **Sidebar Profile** — Availability status, portrait, short bio, social links, direct `Let's Talk` CTA, downloadable CV (`others/Mr_Layan_Moyura.pdf`), location, and email.
- **Hero** — Summary statement, rotating role titles via Typed.js, and key stats (`3+` years experience, `9` shipped projects, `1` IEEE publication).
- **Projects** — 9 filterable cards (`All`, `AI Projects`, `Software`, `Networking`, `Other`) with Lightbox image previews, tech tags, and GitHub links.
- **Experience & Education** — Chronological timeline covering Vogue Jewellers, Soft Gallery (Associate & Intern), SriLankan Airlines, and the University of Ruhuna (`B.Sc Hons`, GPA `3.63 / 4.00`).
- **Core Tools & Infrastructure** — 9-card stack grid covering AI coding workflows (Google Antigravity, OpenAI Codex), Angular, .NET Core/C#, AWS, Supabase, Azure DevOps & Docker, MSSQL & PostgreSQL, and VMware ESXi & PRTG.
- **Articles & Papers** — Highlighted IEEE EUROCON 2025 publication on MPTCP WiFi-LTE integration alongside two earlier research papers.
- **Contact** — Client-side validated contact form submitted via Formspree, plus quick contact cards.

## Featured Projects

| Project | Category | Key Tech | Links |
| :--- | :--- | :--- | :--- |
| **WorkFlowPro (Jiva)** | Enterprise SaaS & DevOps | `.NET 9`, `Angular 22`, `PostgreSQL 17`, `Docker`, `GitHub Webhooks` | [GitHub](https://github.com/layanpro123456/WorkFlowPro) |
| **Apex LifeOS (AI Finance Tracker)** | AI Finance & Personal ERP | `Google Gemini Flash`, `Voice STT`, `GPS Mobility`, `Supabase`, `Android APK` | [Live](https://layanpro123456.github.io/ai-finance-tracker/) / [GitHub](https://github.com/layanpro123456/ai-finance-tracker) |
| **Formula Racing 3D** | 3D Web Simulation | `Next.js 14`, `Babylon.js`, `Havok Physics WASM`, `TypeScript` | [Live](https://layanpro123456.github.io/formula-racing-3d/) / [GitHub](https://github.com/layanmoyura/formula-racing-3d) |
| **MPTCP Router** | Networking & Protocols | `MPTCP`, `Linux`, `Routing Protocols` | — |
| **VEGE.COM Web App** | Full Stack Web App | `Angular`, `.NET Core API`, `MSSQL` | [Frontend](https://github.com/layanmoyura/vegetable_distribution_sysetm_frontend) / [Backend](https://github.com/layanmoyura/vegetable_distribution_system_backend) |
| **E2E Encrypted Chat** | Security & Messaging | `Cryptography`, `WebSockets`, `JavaScript` | [GitHub](https://github.com/layanmoyura/Client-Server-Encrypted-Chat-App) |
| **Digital Spirit Level** | Embedded & Hardware | `Embedded C`, `Sensors`, `Hardware` | [GitHub](https://github.com/layanmoyura/embededproject) |
| **ST PIZZA Web App** | E-Commerce Application | `Full Stack`, `JavaScript`, `UI/UX` | [GitHub](https://github.com/layanmoyura/Pizzeiro) |
| **Rail Ticket WPF App** | Desktop (.NET / WPF) | `C# .NET`, `WPF`, `MSSQL` | [GitHub](https://github.com/layanmoyura/GUI_mini_project) |

## Tech Stack & Libraries

- **Core:** HTML5, CSS3 custom properties, JavaScript (jQuery 3.4.1)
- **Motion & Interaction:** GSAP 3.12.5 + ScrollTrigger (respects `prefers-reduced-motion`), Typed.js, Lightbox2, jQuery Easing
- **Icons & Fonts:** FontAwesome 5.10.0, Google Fonts (`Inter`, `JetBrains Mono`)
- **Forms & Analytics:** `jqBootstrapValidation`, Formspree AJAX endpoint, Google Analytics (`gtag.js`)
- **SEO & PWA Metadata:** Open Graph, Twitter Card, JSON-LD `Person` schema, `sitemap.xml`, `robots.txt`, `site.webmanifest`, and app icons

## Project Structure

```text
portfolio-site/
├── index.html              # Single-page markup, metadata, JSON-LD, and sections
├── css/
│   └── style.css           # Design system tokens, layout, responsive & override rules
├── js/
│   └── main.js             # Preloader, GSAP motion, ScrollSpy, Typed.js, project filters
├── mail/
│   ├── contact.js          # Formspree AJAX submission handler
│   └── jqBootstrapValidation.min.js
├── img/                    # Portrait, project screenshots/banners, and paper covers
├── lib/                    # Vendored third-party frontend libraries
├── others/
│   └── Mr_Layan_Moyura.pdf # Downloadable CV
├── robots.txt
├── sitemap.xml
├── site.webmanifest
└── favicon.* / *.png       # Favicon and app icon assets
```

## Local Preview

Because the site is pure static HTML/CSS/JS, you can preview it directly with any local HTTP server:

```bash
git clone https://github.com/layanmoyura/portfolio-site.git
cd portfolio-site
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser. (You can also use the VS Code Live Server extension.)

## Deployment

The site is served directly via **GitHub Pages** from the `main` branch root (`/`). Pushing updates to `origin main` publishes changes automatically.

## Customization Notes

- **Content:** Edit projects, experience entries, tools, and publications directly in `index.html`.
- **Resume / CV:** Replace `others/Mr_Layan_Moyura.pdf` while keeping the same filename (or update the sidebar link in `index.html`).
- **Contact Form:** Update the Formspree endpoint URL in `mail/contact.js` if using a different account.
- **Analytics:** Replace or remove the `gtag.js` measurement ID near the bottom of `index.html`.
- **Theme:** Core color, typography, and spacing tokens are defined under `:root` in `css/style.css` (with final redline overrides appended at the bottom of the file).
- **SEO:** Update `<lastmod>` in `sitemap.xml` when publishing major content updates.

## Contact

- **Website:** https://layanmoyura.github.io/portfolio-site/
- **GitHub:** https://github.com/layanmoyura
- **LinkedIn:** https://linkedin.com/in/layanmoyura
- **Email:** layanmoyura@gmail.com
