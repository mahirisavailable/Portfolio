import pacmanPreview from '../assets/pacman-preview.jpg';
import inventoryPreview from '../assets/inventory-preview.jpg';
import aniblogPreview from '../assets/aniblog-preview.png';

export const FEATURED_PROJECTS = [
  {
    id: 'pacman-remix',
    index: '01',
    title: 'PacMan: Remix',
    category: 'Game Development · University Project',
    description:
      'A C-based implementation of the classic Pac-Man game, developed as a university project focusing on game logic, input handling, ghost behavior, and fundamental game development concepts',
    technologies: ['C', 'Raylib'],
    image: pacmanPreview,
    imageAlt:
      'Collage of PacMan: Remix screenshots showing classic maze gameplay, title menu with Wormhole and Tom & Jerry theme options, Tom & Jerry gameplay, and the Game Over high score screen',
    isDummyImage: false,
    links: {
      repo: 'https://github.com/mahirisavailable/PacMan',
      demo: 'https://mahirisbusy.itch.io/pacman-remix',
      demoLabel: 'Download on Itch.io',
    },
    accentStyle: 'arcade',
  },
  {
    id: 'inventory-management',
    index: '02',
    title: 'Inventory Management System',
    category: 'Hackathon Concept · Retail Analytics',
    description:
      'A software concept designed to help small retailers make better inventory decisions by analyzing sales patterns, monitoring stock levels, and reducing overstocking and stockouts',
    technologies: [],
    placeholderTags: ['Concept / Architecture', 'lorem__ stack-tbd'],
    image: inventoryPreview,
    imageAlt:
      'Dummy dashboard concept preview for Inventory Management System showing dark analytics panels and stock level indicators',
    isDummyImage: true,
    note: 'lorem__ hackathon concept preview — attach repository or confirmed stack when finalized.',
    links: {},
    accentStyle: 'dashboard',
  },
  {
    id: 'aniblog',
    index: '03',
    title: 'AniBlog',
    category: 'Web Development · Static Multi-Page Blog',
    description:
      'An anime-focused character study blog built with vanilla web technologies, featuring live title/tag search, tag filtering, and dedicated themed article pages for each character study',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: aniblogPreview,
    imageAlt:
      'Screenshot of AniBlog showing the dark-themed header, search input, tag filter dropdown, and character study article cards',
    isDummyImage: false,
    links: {
      repo: 'https://github.com/mahirisavailable/AniBlog',
      demo: 'https://mahirisavailable.github.io/AniBlog/',
      demoLabel: 'Live Site',
    },
    accentStyle: 'editorial',
  },
];

export const SECONDARY_PROJECTS = [
  {
    id: 'developer-portfolio',
    index: '04',
    title: 'Developer Portfolio',
    description:
      'Personal portfolio showcasing technical skills and software projects, live Codeforces and LeetCode progress, and GitHub contribution activity with dark/light theming',
    technologies: ['React', 'Tailwind CSS', 'Vite'],
    links: {
      repo: 'https://github.com/mahirisavailable/Portfolio',
      demo: 'https://portfolio-mahirisbusy.vercel.app/',
      demoLabel: 'Live Site',
    },
  },
  {
    id: 'bookmark',
    index: '05',
    title: 'Bookmark',
    description:
      'Personal bookmark dashboard featuring a curated collection of frequently used websites, tools, resources, and repositories, organized category-wise for easier navigation and improved productivity',
    technologies: ['HTML', 'CSS'],
    links: {
      repo: 'https://github.com/mahirisavailable/Bookmark',
      demo: 'https://mahirisavailable.github.io/Bookmark/',
      demoLabel: 'Live Site',
    },
  },
  {
    id: 'jumping-monster',
    index: '06',
    title: 'Jumping Monster',
    description:
      'lorem__ game mechanics, engine details, and repository links to be added after review',
    technologies: ['Game Dev'],
    links: {},
  },
  {
    id: 'cp-pulse',
    index: '07',
    title: 'cp_pulse',
    description:
      'lorem__ tool overview, competitive programming workflow, and repository links to be added after review',
    technologies: ['Tooling'],
    links: {},
  },
];
