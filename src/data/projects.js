import pacmanPreview from '../assets/pacman-preview.jpg';
import inventoryPreview from '../assets/inventory-preview.jpg';
import cpPreview from '../assets/cp-preview.jpg';

export const FEATURED_PROJECTS = [
  {
    id: 'pacman-remix',
    index: '01',
    title: 'PacMan: Remix',
    category: 'Game Development · University Project',
    description:
      'A C-based implementation of the classic Pac-Man game, developed as a university project. Focuses on game logic, input handling, ghost behavior, and fundamental game development concepts.',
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
      'A software concept designed to help small retailers make better inventory decisions by analyzing sales patterns, monitoring stock levels, and reducing overstocking and stockouts.',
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
    id: 'competitive-programming',
    index: '03',
    title: 'Competitive Programming',
    category: 'Algorithms & Problem Solving · Ongoing',
    description:
      'An ongoing journey of solving algorithmic problems, exploring data structures, and improving problem-solving skills through competitive programming platforms.',
    technologies: ['C++', 'Algorithms', 'Data Structures'],
    image: cpPreview,
    imageAlt:
      'Dummy algorithmic visualization showing a dark code editor window paired with a planar shortest-path graph in lime green',
    isDummyImage: true,
    note: 'lorem__ add curated problem-set notes or GitHub archive link if desired.',
    links: {
      codeforces: 'https://codeforces.com/profile/mahirisbusy',
      leetcode: 'https://leetcode.com/u/mahirisbusy/',
    },
    accentStyle: 'algorithmic',
  },
];

export const SECONDARY_PROJECTS = [
  {
    id: 'aniblog',
    index: '04',
    title: 'AniBlog',
    description:
      'lorem__ short summary of AniBlog — layout, purpose, and key takeaways to be updated.',
    technologies: ['Web'],
    links: {
      repo: 'https://github.com/mahirisavailable/AniBlog',
      demo: 'https://mahirisavailable.github.io/AniBlog/',
      demoLabel: 'Live Site',
    },
  },
  {
    id: 'bookmark',
    index: '05',
    title: 'Bookmark',
    description:
      'lorem__ short summary of Bookmark — core functionality and architecture notes to be updated.',
    technologies: ['Web'],
    links: {
      repo: 'https://github.com/mahirisavailable/Bookmark',
      demo: 'https://mahirisavailable.github.io/Bookmark/',
      demoLabel: 'Live Site',
    },
  },
  {
    id: 'jumping-monster',
    index: '06',
    title: 'JumpingMonster',
    description:
      'lorem__ game mechanics, engine details, and repository links to be added after review.',
    technologies: ['Game Dev'],
    links: {},
  },
  {
    id: 'cp-pulse',
    index: '07',
    title: 'cp_pulse',
    description:
      'lorem__ tool overview, competitive programming workflow, and repository links to be added after review.',
    technologies: ['Tooling'],
    links: {},
  },
];
