# Mahir Ahmed — Developer Portfolio

Personal developer portfolio built with React, Vite, Tailwind CSS, Framer Motion, and Lucide React.

## Customization Checklist (Review & Replace)

- **Dummy Project Previews**: Replace the placeholder images in `src/assets/`:
  - `src/assets/pacman-preview.jpg`
  - `src/assets/inventory-preview.jpg`
  - `src/assets/cp-preview.jpg`
- **Placeholder Copy (`lorem__`)**: Search for `lorem__` in `src/data/projects.js` to fill in notes for the featured projects and descriptions/links for `AniBlog`, `Bookmark`, `JumpingMonster`, and `cp_pulse`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to Vercel

1. Push this repository to GitHub (`git init`, `git add .`, `git commit -m "Initial portfolio"`, `git remote add origin <repo-url>`, `git push -u origin main`).
2. Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub.
3. Import your portfolio repository — Vercel automatically detects **Vite** (`npm run build`, output `dist`).
4. Click **Deploy**. Every subsequent push to `main` triggers an automatic production deployment.
