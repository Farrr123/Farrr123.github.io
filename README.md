<div align="center">

# 🌐 Saad Hany — Interactive Engineering Portfolio

### Zero-Dependency, Bilingual (EN / AR RTL), Dark/Light Interactive Portfolio on GitHub Pages

[![Live Demo](https://img.shields.io/badge/🚀_Visit_Live_Portfolio-farrr123.github.io-0A66C2?style=for-the-badge)](https://farrr123.github.io)
[![HTML5](https://img.shields.io/badge/HTML5-Semantic-E34F26?style=for-the-badge&logo=html5&logoColor=white)](index.html)
[![CSS3](https://img.shields.io/badge/CSS3-Design_Tokens-1572B6?style=for-the-badge&logo=css3&logoColor=white)](style.css)
[![JavaScript](https://img.shields.io/badge/Vanilla_JS-Zero_Frameworks-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](app.js)
[![Bilingual](https://img.shields.io/badge/i18n-EN_%2F_AR_(RTL)-10B981?style=for-the-badge)](#key-features)
[![GitHub Pages](https://img.shields.io/badge/Hosted_On-GitHub_Pages-181717?style=for-the-badge&logo=github)](https://farrr123.github.io)

*An Apple-inspired, ultra-fast static portfolio showcasing my progression across Python data tools, desktop software, and life sciences — engineered with pure HTML, CSS, and Vanilla JavaScript.*

[Live Site](https://farrr123.github.io) • [Visual Preview](#-visual-preview) • [Sections & Features](#key-features) • [Local Preview](#-local-preview)

</div>

---

## 🎬 Visual Preview

<div align="center">
  <a href="https://farrr123.github.io">
    <img src="assets/portfolio-preview.gif" alt="Saad Hany Interactive Portfolio Walkthrough — Light/Dark Mode, Arabic RTL, Bento Grid & Case Study Modal" width="90%" />
  </a>
  <br />
  <sub><b>Live Walkthrough:</b> Adaptive Light/Dark Theme → Instant English/Arabic (RTL) Toggle → Apple Bento Project Grid → Interactive Case Study Modal</sub>
</div>

<br />

| Adaptive Dark Mode Hero | Selected Work — Apple Bento Grid |
| :---: | :---: |
| <img src="assets/portfolio-hero-dark.png" alt="Portfolio Dark Mode Hero Section" width="100%" /> | <img src="assets/portfolio-bento-grid.png" alt="Portfolio Selected Work Bento Grid" width="100%" /> |

---

## Key Features

> [!TIP]
> Everything on the site is driven by a **Single Source of Truth** (`data.js`), allowing projects, bilingual copy (`en` & `ar`), academic stages, and links to be updated cleanly without editing HTML markup.

| Section / Capability | Implementation Highlights (Verified from Source) |
| :--- | :--- |
| **Hero & Pre-Rendered First Paint** | Zero-CLS pre-rendered hero with availability badge, dynamic academic stage progression (`year2` → `graduate`), direct CV download (`assets/Saad-Hany-CV.pdf`), and instant FOUC-free theme/direction restore before paint. |
| **01 · Selected Work (Bento Grid)** | Responsive Apple-style Bento layout featuring **Business Data Analyzer**, **CSV Data Cleaner Pro**, **Downloads Organizer**, and **Elzero Python Engineering Archive** — each opening an accessible **Interactive Case Study Modal** (`Overview`, `Problem Solved`, `Architecture & Stack`, `Engineering Highlights`, and direct GitHub CTA). |
| **02 · Core Capabilities** | Structured two-column showcase pairing **Data & Python Engineering** skill chips with **Life Sciences & Clinical Lab Training** credentials. |
| **03 · Current Focus & Roadmap** | 3-phase timeline connecting current Python/desktop software engineering with Biotechnology & Bioinformatics and offline scientific/AI workflows. |
| **04 · Minimal Contact & Toast UX** | One-click **Copy Email** action with an Apple-style status toast notification alongside direct GitHub and LinkedIn links. |
| **Bilingual EN / AR (LTR ↔ RTL)** | Instant toggle switching all strings, `lang`, `dir` (`ltr`/`rtl`), typography (`Inter`, `IBM Plex Sans Arabic`, `IBM Plex Mono`), and directional SVG icons, persisted via `localStorage`. |
| **SEO & AI Discoverability** | Complete Open Graph / Twitter Card metadata (`assets/og-image.png`), inline Lucide SVG icon map (zero CDN JS dependencies), semantic landmarks, and a structured [`llms.txt`](llms.txt) profile. |

---

## 🛠️ Verified Architecture & Tech Stack

- **Markup:** Pure semantic `HTML5` ([`index.html`](index.html)) with accessible ARIA modals, skip-to-content links, and non-render-blocking font preloads.
- **Styling:** Custom `CSS3` ([`style.css`](style.css)) with CSS custom properties for Light/Dark themes and full RTL layout mirroring.
- **Logic & Data:** Modular Vanilla ES6+ JavaScript — [`data.js`](data.js) (bilingual content store) + [`app.js`](app.js) (DOM rendering, modal focus management, theme/language state, toast notifications).
- **Zero Build Pipeline:** No frameworks, bundlers, or runtime npm dependencies — deploys directly from `main` to GitHub Pages.

<details>
<summary><b>📂 Repository Structure</b></summary>

```text
Farrr123.github.io/
├── index.html                        # Semantic HTML5 shell with zero-FOUC theme/lang bootstrap
├── style.css                         # Light/Dark design tokens, Bento Grid & RTL styles
├── data.js                           # Single-source bilingual (EN/AR) portfolio data store
├── app.js                            # Vanilla JS renderer, Case Study modal & toast controller
├── llms.txt                          # Machine-readable portfolio summary for AI crawlers
├── README.md                         # Portfolio repository documentation
└── assets/
    ├── favicon.svg                   # Vector site icon
    ├── og-image.png                  # 1200x630 Open Graph / social preview card
    ├── Saad-Hany-CV.pdf              # Downloadable CV linked from hero CTA
    ├── bda-preview-*.webp            # Optimized WebP previews for BDA case study
    ├── csv-cleaner-preview-*.webp    # Optimized WebP previews for CSV Data Cleaner Pro
    ├── portfolio-preview.gif         # Curated interactive walkthrough GIF for README
    ├── portfolio-hero-dark.png       # Dark mode hero showcase screenshot
    └── portfolio-bento-grid.png      # Bento Grid showcase screenshot
```

</details>

---

## 🚀 Local Preview

Clone the repository and serve it locally with any static HTTP server:

```bash
git clone https://github.com/Farrr123/Farrr123.github.io.git
cd Farrr123.github.io

# Start a local static server (Python 3)
python3 -m http.server 8000
```

Then open **`http://localhost:8000`** in your browser.

---

<div align="center">

[![Live Portfolio](https://img.shields.io/badge/🌐_Live_Site-farrr123.github.io-0A66C2?style=for-the-badge)](https://farrr123.github.io)
[![GitHub Profile](https://img.shields.io/badge/GitHub-Farrr123-181717?style=for-the-badge&logo=github)](https://github.com/Farrr123)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Saad_Hany-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/saad-hany-offic1al)

<sub>Pure HTML · CSS · Vanilla JS · Hosted on GitHub Pages</sub>

</div>
