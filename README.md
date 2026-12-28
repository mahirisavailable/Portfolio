# Mahir Ahmed — Developer Portfolio

A responsive personal portfolio for Mahir Ahmed, a BUET Computer Science student focused on competitive programming, software development, and game development. It presents his background, tech stack, featured projects, live competitive programming ratings, and GitHub activity with dark and light themes.

**Live site:** [portfolio-mahirisbusy.vercel.app](https://portfolio-mahirisbusy.vercel.app)

## Highlights

- Responsive single-page portfolio built with React 19, Vite 6, and Tailwind CSS 4
- Dark and light themes with `localStorage` persistence and flash-free boot script
- Live Codeforces rating, rank, solved-problem count, and interactive rating-history chart
- Live GitHub contribution heatmap and public repository totals
- Featured and secondary project showcases with lightbox image previews and external links
- Resume preview modal with direct **Open PDF** and **Download** actions in the `#about` section
- Smooth Framer Motion animations (`LazyMotion`) with `prefers-reduced-motion` support
- Shared magnetic + shimmer primary CTAs (`MagneticCta`)
- Accessible navigation, skip link, visible focus states, WCAG AA contrast, and 44px mobile tap targets
- Open Graph, Twitter Card, JSON-LD (`WebSite` + `Person`), `robots.txt`, and `sitemap.xml`

## Tech Stack

- **Framework:** React 19
- **Build tool:** Vite 6
- **Styling:** Tailwind CSS 4 with CSS custom properties
- **Animation:** Framer Motion 12 (`LazyMotion`)
- **Icons:** Lucide React
- **Deployment:** Vercel

## Codebase Overview

```text
.
├── public/
│   ├── favicon.svg              # Browser favicon
│   ├── Mahir_Ahmed_Resume.pdf   # Resume PDF opened/downloaded from About
│   ├── og-preview.png           # Social-card preview image (1200×630)
│   ├── robots.txt               # Crawler rules
│   └── sitemap.xml              # XML sitemap
├── src/
│   ├── assets/                  # Hero portrait and project preview images
│   ├── components/              # Page sections and reusable UI components
│   │   ├── About.jsx            # Bio, profile snapshot, and resume modal
│   │   ├── BrandIcon.jsx        # Social & platform brand SVG icons
│   │   ├── CompetitiveProgramming.jsx
│   │   ├── Contact.jsx          # Email mailto/copy and social directory
│   │   ├── CustomCursor.jsx     # Pointer-fine custom reticle cursor
│   │   ├── Footer.jsx           # Attribution, source link, back to top, watermark
│   │   ├── GitHubActivity.jsx   # Contribution heatmap and repo summary
│   │   ├── Hero.jsx             # Headline, CTAs, portrait cutout, Dhaka live clock
│   │   ├── MagneticCta.jsx      # Shared magnetic + shimmer primary CTA
│   │   ├── Navbar.jsx           # Sticky nav, scroll progress bar, mobile menu
│   │   ├── Projects.jsx         # Featured & secondary builds + image lightbox
│   │   ├── RatingProgressChart.jsx
│   │   ├── TechStack.jsx        # Languages, libraries, tools, and focus areas
│   │   └── ThemeToggle.jsx      # Dark/light switch
│   ├── data/
│   │   ├── profile.js           # Profile copy, stack, handles, ICPC, socials, nav
│   │   └── projects.js          # Featured and secondary project entries
│   ├── hooks/
│   │   ├── useActiveSection.js
│   │   └── useTheme.js
│   ├── services/
│   │   └── codeforces.js        # Codeforces & GitHub API fetchers with 10m cache
│   ├── utils/
│   │   └── formatDate.js        # Date formatting helpers
│   ├── App.jsx                  # Top-level section composition
│   ├── index.css                # Tailwind import, theme tokens, custom effects
│   ├── main.jsx                 # React entry point and LazyMotion/MotionConfig
│   └── motionFeatures.js        # Lazy-loaded Framer Motion features
├── dist/                        # Generated production build
├── index.html                   # HTML metadata, JSON-LD, fonts, theme script
├── vite.config.js               # Vite, React, and Tailwind configuration
├── vercel.json                  # Vercel build configuration
└── package.json                 # Scripts and dependencies
```

## Page Sections

- **Hero** — Introduction, primary calls to action, portrait cutout, and live Dhaka time
- **About (`/* INTRO */`)** — Background narrative, profile snapshot, and resume modal
- **Tech Stack** — Languages, libraries, technologies, and focus areas
- **Projects** — Featured builds (with preview lightbox) and secondary project archive
- **Competitive Programming** — Live Codeforces stats, interactive rating chart, ICPC milestone, and other judge profiles
- **GitHub Activity** — Live contribution heatmap and public repository count
- **Contact** — `mailto:` CTA, one-click email copy, and social directory
- **Footer** — Attribution, portfolio source link, back-to-top button, and watermark

## Live Data Integrations

The app fetches public data directly from browser APIs and caches results in `sessionStorage` for 10 minutes:

| Data | Source | Behavior on failure |
| --- | --- | --- |
| Codeforces profile, solved count, and rating history | `codeforces.com/api` | Shows an error panel with retry and profile links |
| GitHub contributions | `github-contributions-api.jogruber.de` | Shows an unavailable state with retry and profile links |
| GitHub public repository count | `api.github.com` | Gracefully omits unavailable count |

No API keys or environment variables are required.

## Local Development

### Prerequisites

- Node.js 18 or newer
- npm

### Start the development server

```bash
git clone https://github.com/mahirisavailable/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Vite will print the local URL, normally `http://localhost:5173`.

### Production build

```bash
npm run build
npm run preview
```

The production build is written to `dist/`, which is also the configured Vercel output directory.

## Deployment

The included `vercel.json` configures Vite as the framework:

```json
{
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist"
}
```

To deploy:

1. Push the repository to GitHub.
2. Import it at [Vercel](https://vercel.com/new).
3. Accept the detected Vite build settings.
4. Deploy; subsequent pushes to `main` trigger production deployments.

## Customization

- Profile details, tech stack, handles, contest milestones, and social links: [`src/data/profile.js`](src/data/profile.js)
- Featured and secondary projects: [`src/data/projects.js`](src/data/projects.js)
- Hero portrait and project preview images: [`src/assets/`](src/assets/)
- Resume PDF and social preview card: [`public/`](public/)
- Dark/light design tokens and surface effects: [`src/index.css`](src/index.css)
- Metadata, JSON-LD schema, fonts, and favicon: [`index.html`](index.html)

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Serve the production build locally |

## Author

**Mahir Ahmed**  
BUET Computer Science student  
[GitHub](https://github.com/mahirisavailable) · [Codeforces](https://codeforces.com/profile/mahirisbusy) · [Email](mailto:mahirisbusy69@gmail.com)