import pacmanPreview from '../assets/pacman-preview.jpg';
import ninthFloorPreview from '../assets/ninth-floor-preview.jpg';
import aniblogPreview from '../assets/aniblog-preview.png';

export const FEATURED_PROJECTS = [
  {
    id: 'pacman-remix',
    index: '01',
    title: 'PacMan: Remix',
    category: 'Game Development · University Project',
    team: 'Team of 2',
    description:
      'A C-based implementation of the classic Pac-Man game, developed as a university project focusing on game logic, ghost behavior, and fundamental game development concepts.',
    highlights: [
      'Built almost the entire game solo: menu system, ghost AI logic, scoring & high score',
      'Implemented Wormhole mode and the Tom & Jerry theme',
    ],
    technologies: ['C', 'Raylib'],
    image: pacmanPreview,
    imageWidth: 1376,
    imageHeight: 768,
    imageAlt:
      'Collage of PacMan: Remix screenshots showing classic maze gameplay, title menu with Wormhole and Tom & Jerry theme options, Tom & Jerry gameplay, and the Game Over high score screen',
    isDummyImage: false,
    links: {
      repo: 'https://github.com/mahirisavailable/PacMan',
      demo: 'https://mahirisbusy.itch.io/pacman-remix',
      demoLabel: 'Download',
    },
    accentStyle: 'arcade',
  },
  {
    id: 'ninth-floor',
    index: '02',
    title: 'Ninth Floor',
    category: 'Game Development · Intra BUET Game Jam',
    team: 'Team of 4',
    description:
      'A narrative detective game built around Degrees of Freedom, where interrogating suspects, gathering evidence, and solving puzzles progressively unlocks 1D, 2D, and 3D movement.',
    highlights: [
      'Wrote the main story & script and created 2D assets',
      'Built movement and collision logic in the game',
    ],
    technologies: ['Unity', 'C#'],
    image: ninthFloorPreview,
    imageWidth: 1600,
    imageHeight: 900,
    imageAlt:
      'Collage of Ninth Floor screenshots showing the title screen, 1D campus gate movement, Roll the Ball sliding groove puzzle, and Detective Diary evidence notebook',
    isDummyImage: false,
    links: {
      repo: 'https://github.com/RR-akif/DOF_GameJam',
      demo: 'https://imminent-frog.itch.io/ninth-floor',
      demoLabel: 'Download',
    },
    accentStyle: 'detective',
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
    imageWidth: 1440,
    imageHeight: 868,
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
    title: 'Portfolio',
    description:
      'Personal portfolio showcasing technical skills and software projects, live Codeforces rating progress, and GitHub contribution activity with dark/light theming',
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
    id: 'haalkhata',
    index: '06',
    title: 'Haalkhata',
    team: 'Team of 4',
    description:
      'Inventory management system helping small retailers track stock levels, analyze sales patterns, and reduce both overstocking and unexpected stockouts.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    links: {
      repo: 'https://github.com/rumman-reza/HaalKhata',
      demo: 'https://haal-khata-zeta.vercel.app/',
      demoLabel: 'Live Demo',
    },
  },
  {
    id: 'jumping-monster',
    index: '07',
    title: 'Jumping Monster',
    description:
      'A 2D arcade jumper game written in C using Raylib, exploring gravity physics, obstacle collision handling, and real-time game loop mechanics',
    technologies: ['C', 'Raylib'],
    links: {
      repo: 'https://github.com/mahirisavailable/JumpingMonster',
    },
  },
];
