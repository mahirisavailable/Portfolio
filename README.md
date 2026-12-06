# Mahir Ahmed — Developer Portfolio

A responsive personal portfolio for Mahir Ahmed, a BUET Computer Science student and aspiring software engineer. The site presents his background, technical focus, featured projects, competitive programming profiles, and GitHub activity through an editorial, terminal-inspired interface with dark and light themes.

**Live site:** [portfolio-mahirisbusy.vercel.app](https://portfolio-mahirisbusy.vercel.app)

## Highlights

- Responsive single-page portfolio built with React and Vite
- Dark and light themes with local-storage persistence
- Live Codeforces rating, rank, solved-problem, and rating-history data
- Live LeetCode statistics with timeout and fallback handling
- GitHub contribution heatmap and public profile statistics
- Featured and secondary project showcases with images and external links
- Smooth Framer Motion transitions with reduced-motion support
- Accessible navigation, skip link, visible focus states, and custom cursor fallback
- Open Graph, Twitter Card, favicon, and theme metadata

## Tech Stack

- **Framework:** React 19
- **Build tool:** Vite 6
- **Styling:** Tailwind CSS 4 with CSS custom properties
- **Animation:** Framer Motion 12
- **Icons:** Lucide React
- **Deployment:** Vercel
- **Analytics:** Vercel Analytics

## Codebase Overview

```text
.
├── public/
│   ├── favicon.svg       # Browser favicon
│   └── og-preview.svg    # Social-card preview image
├── src/
│   ├── assets/           # Project preview images
│   ├── components/       # Page sections and UI components
│   ├── data/
│   │   ├── profile.js    # Profile, links, expertise, and navigation data
│   │   └── projects.js   # Featured and secondary project data
│   ├── hooks/
│   │   ├── useTheme.js
│   │   └── useActiveSection.js
│   ├── services/
│   │   └── codeforces.js # Codeforces, LeetCode, and GitHub API requests
│   ├── App.jsx           # Top-level section composition
│   ├── main.jsx          # React entry point and global providers
│   └── index.css         # Tailwind import and design tokens
├── dist/                 # Generated production build
├── index.html            # HTML metadata and theme-application script
├── vite.config.js        # Vite, React, and Tailwind configuration
├── vercel.json           # Vercel build configuration
└── package.json          # Scripts and dependencies
```

The application mounts `src/main.jsx`, which renders `src/App.jsx` inside React Strict Mode and Framer Motion's `MotionConfig`. `App.jsx` composes the main sections, applies the persistent theme, tracks the active navigation section, and includes the custom cursor.

Portfolio content is separated into `src/data/profile.js` and `src/data/projects.js`. API integrations live in `src/services/codeforces.js`, while reusable theme and scroll-position behavior is implemented by hooks in `src/hooks/`.

## Page Sections

- **Hero** — Name, role, introduction, and primary calls to action
- **About** — Education, interests, and personal background
- **Expertise** — Competitive programming, algorithms, development, and learning
- **Tech Stack** — Languages, libraries, and focus areas
- **Projects** — Featured cards and a compact project archive
- **Competitive Programming** — Codeforces and LeetCode statistics
- **GitHub Activity** — Contribution heatmap and public repository totals
- **Contact** — Social profiles and email links
- **Footer** — Navigation and portfolio attribution

## Live Data Integrations

The app fetches public information directly from browser APIs:

| Data | Source | Behavior on failure |
| --- | --- | --- |
| Codeforces profile, solved count, and rating history | Codeforces API | Shows an error panel with retry and profile links |
| LeetCode totals | Community endpoints with fallback | Hides unverified statistics and links to the profile |
| GitHub contributions | GitHub Contributions API and GitHub REST API | Shows an unavailable state with retry and profile links |

No API keys or environment variables are currently required.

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
4. Deploy; subsequent pushes to `main` can trigger production deployments.

## Customization

Most personal content can be changed without editing components:

- Update profile details, expertise, technology items, handles, and social links in [`src/data/profile.js`](src/data/profile.js).
- Update featured and secondary projects in [`src/data/projects.js`](src/data/projects.js).
- Replace project images in [`src/assets/`](src/assets/).
- Update dark and light design tokens in [`src/index.css`](src/index.css).
- Update title, description, social-card metadata, fonts, and favicon in [`index.html`](index.html).

The following areas still contain intentional placeholder or concept content:

- The Inventory Management System is marked as a hackathon concept with placeholder tags.
- Jumping Monster and `cp_pulse` contain descriptions that need final details.
- Project repository or demo links for unfinished entries are intentionally absent.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Serve the production build locally |

## Author

**Mahir Ahmed**  
BUET Computer Science student  
[GitHub](https://github.com/mahirisavailable) · [LinkedIn](https://www.linkedin.com/) · [Email](mailto:mahirisbusy69@gmail.com)
