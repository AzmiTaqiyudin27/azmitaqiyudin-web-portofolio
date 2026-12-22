# Azmi Taqiyudin — Personal Data Analyst Portfolio

A clean, responsive, bilingual (**Indonesian / English**) personal portfolio website built with pure **HTML5, CSS3, and Vanilla JavaScript**. Designed to present Data Analytics & Business Intelligence case studies, technical skills, academic background, and measurable internship impact in a recruiter-friendly layout.

- **Live Website:** [azmitaqiyudin-web-portofolio-git-main-azmi14.vercel.app](https://azmitaqiyudin-web-portofolio-git-main-azmi14.vercel.app)
- **Repository:** [github.com/AzmiTaqiyudin27/azmitaqiyudin-web-portofolio](https://github.com/AzmiTaqiyudin27/azmitaqiyudin-web-portofolio)

---

## Key Features

- **7 Essential Portfolio Sections:** Structured reading flow covering **Hero → Profile → Education → Experiences → Skills & Featured Projects → Awards & Certifications → Contact & CTA**.
- **Bilingual Toggle (`ID` / `EN`) & Theme Switcher (`Dark` / `Light`):** Instant language and theme switching persisted in `localStorage`, paired with a transparent-background portrait (`assets/foto.png`) that adapts to both themes.
- **Interactive Project Filtering:** Filter featured case studies by toolset (`All`, `Excel & Dashboard`, `SQL & Tableau`, `BI & Reporting`).
- **Dashboard Lightbox & Case Study Modals:**
  - Click any project dashboard thumbnail to zoom in via a full-screen lightbox.
  - Click **Detail Analisis / View Case Study** to inspect the structured analytical breakdown (*Context & Problem → Approach & Tools → Key Insights & Impact*).
- **Recruiter-Ready Downloads & Quick Actions:**
  - Direct download buttons for **CV (PDF)** and **Portfolio Presentation Deck (PPTX)** in both Hero and Contact sections.
  - One-click **Copy Email** button (`aztaqiyudin@gmail.com`) and verified external links (Tableau Public, Google Drive, Accredify badge, LinkedIn, GitHub).
- **Responsive Multi-Device Layout & PWA Metadata:** Optimized for desktop, tablet (`<= 960px`), and mobile (`<= 640px`) with zero horizontal overflow and `manifest.json` support.

---

## Featured Projects

| Project | Tools | Highlights |
| :--- | :--- | :--- |
| **Key Patterns of COVID-19 Spread in South Korea** | SQL (MySQL), Tableau Public | Identified March 5, 2020 peak (Bonghwa & Gyeongsan hotspots), 50s age group (2,113 cases), 64.66% female, and 56.72% released rate. |
| **HaloMart Sales Data Analysis** | Microsoft Excel, Dynamic Arrays, Pivot Table | Cleaned 121 records, flagged 3 duplicate IDs (6 cells) and 13 Pending orders; IDR 59,020,600 net sales led by Makassar (26.8%), Electronics (38.3%), and Q3 (39.4%). |
| **Donor Segmentation — PT Air Untuk Negeri** | Microsoft Excel, PivotChart, Slicer & Timeline | Segmented 100 donors across 1,000 transactions (IDR 4,024,300,000; Jan–Oct 2025): 85 Diamond, 9 Gold, 5 Silver, 1 Bronze; 84 Active, 13 Loyal, 3 Passive; Top 5 = 12.9%. |
| **Third-Party Funds (DPK) Monitoring Dashboard** | Excel, Tableau, Power BI | *Non-NDA Summary* from Bank Syariah Indonesia internship — reduced data preparation time by ~30% and reporting turnaround by ~50%. |

---

## Project Structure

```text
.
├── assets/
│   ├── cv-azmi-taqiyudin.pdf
│   ├── foto.png
│   ├── portofolio-azmi-taqiyudin.pptx
│   ├── project-covid-korsel.png
│   ├── project-donatur-aun.png
│   └── project-halomart.png
├── .gitignore
├── index.html
├── manifest.json
├── README.md
├── script.js
├── style.css
└── vercel.json
```

---

## Local Development

Because this is a pure static site with zero build dependencies, you can preview it locally using any static HTTP server:

```bash
# Using Node.js
npx serve .

# Or using Python
python -m http.server 8080
```

Then open `http://localhost:8080` (or the port shown in your terminal).

---

## Deployment

Configured for zero-config static deployment on **Vercel** via `vercel.json` (`cleanUrls: true`):
- **Framework Preset:** `Other`
- **Build Command:** *(empty)*
- **Output Directory:** `./`

Pushing to the `main` branch automatically triggers a new Vercel deployment.

---

## Privacy & NDA Notice

- Personal sensitive identifiers (home address, ID numbers, and personal phone numbers) are intentionally omitted.
- Company-internal datasets and screenshots from the Bank Syariah Indonesia internship are excluded in compliance with Non-Disclosure Agreement (NDA) requirements; only high-level methodology and efficiency metrics are presented.

---

## Contact

- **Email:** aztaqiyudin@gmail.com
- **LinkedIn:** [linkedin.com/in/aztaqiyudin](https://www.linkedin.com/in/aztaqiyudin)
- **GitHub:** [github.com/AzmiTaqiyudin27](https://github.com/AzmiTaqiyudin27/)
