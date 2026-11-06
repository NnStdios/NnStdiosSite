/**
 * Interface text (buttons, labels, headings).
 * Studio and game content lives in src/content instead.
 *
 * This English file is the reference: sr.ts and ru.ts must have the same keys,
 * and TypeScript will point out anything missing.
 */
const en = {
  meta: {
    homeTitle: 'NnStdios, independent game studio',
    notFoundTitle: 'Page not found',
  },
  nav: {
    games: 'Games',
    about: 'About',
    team: 'Team',
    contact: 'Contact',
    skip: 'Skip to content',
    openMenu: 'Open menu',
    home: 'Home',
  },
  hero: {
    primary: 'See our games',
    secondary: 'Meet the team',
  },
  games: {
    title: 'Games we are making',
    open: 'View game',
    empty: 'No games here yet. Add a file to src/content/games to show one.',
  },
  status: {
    released: 'Released',
    'in-development': 'In development',
    prototype: 'Prototype',
    'game-jam': 'Game jam',
    concept: 'Concept',
    'on-hold': 'On hold',
  },
  about: {
    label: 'About us',
    earlierTitle: 'Earlier work',
    earlierText: 'A few of the projects we worked on before.',
    visit: 'Open project',
  },
  team: {
    title: 'The people behind the games',
    profile: 'View profile',
    skills: 'Skills',
    workedOn: 'Projects',
    links: 'Links',
    noGames: 'No public games yet.',
  },
  supporters: {
    title: 'Supporters',
    text: 'Thank you to everyone who helps us keep going.',
  },
  contact: {
    title: 'Let’s make something together',
    follow: 'Follow our work',
  },
  game: {
    back: 'All games',
    trailer: 'Watch trailer',
    status: 'Status',
    engine: 'Engine',
    platforms: 'Platforms',
    genre: 'Genre',
    year: 'Year',
    team: 'Made by',
    more: 'More games',
    playVideo: 'Play video',
    openImage: 'Open image',
    prev: 'Previous',
    next: 'Next',
    close: 'Close',
  },
  notFound: {
    title: 'Nothing here',
    text: 'This page does not exist or was moved.',
    back: 'Back to home',
  },
  links: {
    website: 'Website',
    download: 'Download',
    email: 'Email',
    git: 'Git',
  },
  ui: {
    language: 'Language',
    theme: 'Theme',
    light: 'Light',
    dark: 'Dark',
    toTop: 'Back to top',
    rights: 'All rights reserved.',
  },
}

export type Dictionary = typeof en
export default en
