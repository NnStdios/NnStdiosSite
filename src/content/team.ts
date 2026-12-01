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
      en: 'Co-founded NnStdios and leads development. A Unity developer with 6+ years of experience who writes most of our gameplay code and systems in C#. Outside Unity, also codes in Zig and models in Blender.',
      sr: 'Jedan od osnivača NnStdiosa i vođa razvoja. Unity developer sa više od 6 godina iskustva, u C#-u piše najveći deo gejmplej koda i sistema u našim igrama. Van Unityja programira u Zigu i modeluje u Blenderu.',
      ru: 'Один из основателей NnStdios, руководит разработкой. Unity-разработчик с опытом более 6 лет, пишет на C# большую часть игрового кода и систем в наших играх. Помимо работы в Unity, программирует на Zig и моделирует в Blender.',
    },
    skills: ['Unity', 'C#', 'Zig', 'Blender', { en: 'Game design', sr: 'Dizajn igara', ru: 'Геймдизайн' }],
    links: [
      { kind: 'github', url: 'https://github.com/nnra6864' },
      { kind: 'website', url: 'https://nnra6864.github.io/nnra/', label: { en: 'Portfolio', sr: 'Portfolio', ru: 'Портфолио' } },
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
      en: 'Co-founded NnStdios. A Unity developer with 6+ years of experience. Outside Unity, also codes in C# and Rust and likes to draw. Founder of BiggyStudios.',
      sr: 'Jedan od osnivača NnStdiosa. Unity developer sa više od 6 godina iskustva. Van Unityja programira u C#-u i Rustu i voli da crta. Osnivač BiggyStudiosa.',
      ru: 'Один из основателей NnStdios. Unity-разработчик с опытом более 6 лет. Помимо работы в Unity, программирует на C# и Rust и любит рисовать. Основатель BiggyStudios.',
    },
    skills: ['Unity', 'C#', 'Rust', 'Blender', { en: 'Game design', sr: 'Dizajn igara', ru: 'Геймдизайн' }],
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
      sr: 'Naš Blender artist. Modeluje likove, rekvizite i okruženja za naše igre, sa čistom topologijom i pažljivo urađenim UV mapama, tako da je svaki model spreman za teksturisanje. Pomaže i u razvoju.',
      ru: 'Наш Blender-художник. Моделирует персонажей, предметы и окружение для наших игр с чистой топологией и аккуратными UV-развёртками, чтобы каждый ассет был готов к текстурированию. Помогает и с разработкой.',
    },
    skills: [
      'Blender',
      { en: '3D modeling', sr: '3D modelovanje', ru: '3D-моделирование' },
      { en: 'UV mapping', sr: 'UV mapiranje', ru: 'UV-развёртка' },
      { en: 'Environments', sr: 'Okruženja', ru: 'Окружение' },
    ],
  },
  {
    id: 'trowe',
    name: 'Trowe',
    role: {
      en: 'Texture artist & web developer',
      sr: 'Texture artist i web developer',
      ru: 'Художник по текстурам и веб-разработчик',
    },
    // Old Discord avatar link no longer works. Add a new image here.
    avatar: undefined,
    bio: {
      en: 'Turns untextured models into finished assets by painting textures and building materials. Also built this website.',
      sr: 'Pretvara modele bez tekstura u gotove asete: crta teksture i pravi materijale. Napravio je i ovaj sajt.',
      ru: 'Превращает модели без текстур в готовые ассеты: рисует текстуры и собирает материалы. Этот сайт тоже его работа.',
    },
    skills: [
      { en: 'Texturing', sr: 'Teksturisanje', ru: 'Текстурирование' },
      { en: 'Materials', sr: 'Materijali', ru: 'Материалы' },
      { en: 'Web development', sr: 'Izrada sajtova', ru: 'Веб-разработка' },
    ],
  },
])
