import { defineTeam } from './types'

/**
 * Team members, in display order.
 *
 * - `id` is used in a game's `team: [...]` list. The member card then shows
 *   that game automatically, so you never list projects twice.
 * - `avatar` can be any image URL or a file in /public/team/ (for example
 *   '/team/eldrejko.jxl'). If it is missing or fails to load, initials are shown.
 *   Discord avatar links break whenever someone changes their picture, so a
 *   local file is the safer choice.
 */
export const team = defineTeam([
  {
    id: 'nnra6864',
    name: 'nnra6864',
    role: {
      en: 'Co-founder & lead developer',
      sr: 'Saosnivač i glavni developer',
      ru: 'Сооснователь и ведущий разработчик',
    },
    avatar: '/team/nnra6864.jxl',
    bio: {
      en: 'Started NnStdios and leads development. A Unity developer with 6+ years of experience who writes most of our gameplay code and systems in C#. Outside Unity, also writes Zig and models in Blender.',
      sr: 'Pokrenuo je NnStdios i vodi razvoj. Unity developer sa 6+ godina iskustva, piše najveći deo našeg gameplay koda i sistema u C#-u. Van Unity-ja radi i u Zig-u i modeluje u Blender-u.',
      ru: 'Основал NnStdios и руководит разработкой. Unity-разработчик с опытом больше 6 лет, пишет большую часть нашего игрового кода и систем на C#. Помимо Unity пишет на Zig и моделирует в Blender.',
    },
    skills: ['Unity', 'C#', 'Zig', 'Blender', 'Game design'],
    links: [
      { kind: 'github', url: 'https://github.com/nnra6864' },
      { kind: 'website', url: 'https://nnra6864.github.io/nnra/', label: 'Portfolio' },
    ],
  },
  {
    id: 'kubanana',
    name: 'Kubanana',
    role: {
      en: 'Co-founder',
      sr: 'Saosnivač',
      ru: 'Сооснователь',
    },
    avatar: '/team/kubanana.jxl',
    bio: {
      en: 'Started NnStdios. A Unity developer with 6+ years of experience. Outside Unity, also writes C#, Rust, and likes drawing. Founder of BiggyStudios.',
      sr: 'Pokrenuo je NnStdios. Unity developer sa 6+ godina iskustva. Van Unity-ja piše i u C#-u, Rust-u i voli da crta. Osnivač BiggyStudios-a.',
      ru: 'Основал NnStdios. Unity-разработчик с опытом более 6 лет. Помимо Unity, также пишет на C#, Rust и любит рисовать. Основатель BiggyStudios.',
    },
    skills: ['Unity', 'C#', 'Rust', 'Blender', 'Game design'],
    links: [
      { kind: 'github', url: 'https://github.com/Kubanana' },
      { kind: 'github', url: 'https://github.com/BiggyStudios', label: 'BiggyStudios' },
    ],
  },
  {
    id: 'darko',
    name: 'Eldrejko',
    role: {
      en: 'Blender artist & developer',
      sr: 'Blender artist i developer',
      ru: 'Blender-художник и разработчик',
    },
    avatar: '/team/eldrejko.jxl',
    bio: {
      en: 'Our Blender artist. Models the characters, props and environments in our games, with clean topology and careful UV maps so every asset is ready for texturing. Also helps with development.',
      sr: 'Naš Blender artist. Modeluje likove, propove i okruženja u našim igrama, sa čistom topologijom i pažljivo urađenim UV mapama, tako da je svaki model spreman za teksturisanje. Takođe pomaže i oko razvoja.',
      ru: 'Наш Blender-художник. Моделирует персонажей, пропсы и окружение в наших играх, с чистой топологией и аккуратными UV-развёртками, чтобы каждый ассет был готов к текстурированию. Также помогает с разработкой.',
    },
    skills: ['Blender', '3D modeling', 'UV mapping', 'Environments'],
  },
  {
    id: 'trowe',
    name: 'Trowe',
    role: {
      en: 'Texture artist & web developer',
      sr: 'Tekstur artist i web developer',
      ru: 'Текстурщик и веб-разработчик',
    },
    // Old Discord avatar link no longer works. Add a new image here.
    avatar: undefined,
    bio: {
      en: 'Turns untextured models into finished assets by painting textures and building materials. Also built this website.',
      sr: 'Pretvara netekstuirane modele u gotove asete, crta teksture i pravi materijale. On je napravio i ovaj sajt.',
      ru: 'Превращает модели без текстур в готовые ассеты: рисует текстуры и собирает материалы. Ещё он сделал этот сайт.',
    },
    skills: ['Texturing', 'Materials', 'Web development'],
  },
])
