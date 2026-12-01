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
      pl: 'Współzałożyciel i główny programista',
    },
    avatar: '/team/nnra6864.jxl',
    bio: {
      en: 'Co-founded NnStdios and leads development. A Unity developer with 6+ years of experience who writes most of our gameplay code and systems in C#. Outside Unity, also codes in Zig and models in Blender.',
      sr: 'Jedan od osnivača NnStdiosa i vođa razvoja. Unity developer sa više od 6 godina iskustva, u C#-u piše najveći deo gejmplej koda i sistema u našim igrama. Van Unityja programira u Zigu i modeluje u Blenderu.',
      ru: 'Один из основателей NnStdios, руководит разработкой. Unity-разработчик с опытом более 6 лет, пишет на C# большую часть игрового кода и систем в наших играх. Помимо работы в Unity, программирует на Zig и моделирует в Blender.',
      pl: 'Jeden z założycieli NnStdios, kieruje pracami nad grami. Programista Unity z ponad 6-letnim doświadczeniem, pisze w C# większość kodu rozgrywki i systemów w naszych grach. Poza Unity programuje w Zigu i modeluje w Blenderze.',
    },
    skills: ['Unity', 'C#', 'Zig', 'Blender', { en: 'Game design', sr: 'Dizajn igara', ru: 'Геймдизайн', pl: 'Projektowanie gier' }],
    links: [
      { kind: 'github', url: 'https://github.com/nnra6864' },
      { kind: 'website', url: 'https://nnra6864.github.io/nnra/', label: { en: 'Portfolio', sr: 'Portfolio', ru: 'Портфолио', pl: 'Portfolio' } },
    ],
  },
  {
    id: 'kubanana',
    name: 'Kubanana',
    role: {
      en: 'Co-founder',
      sr: 'Saosnivač',
      ru: 'Сооснователь',
      pl: 'Współzałożyciel',
    },
    avatar: '/team/kubanana.jxl',
    bio: {
      en: 'Co-founded NnStdios. A Unity developer with 6+ years of experience. Outside Unity, also codes in C# and Rust and likes to draw. Founder of BiggyStudios.',
      sr: 'Jedan od osnivača NnStdiosa. Unity developer sa više od 6 godina iskustva. Van Unityja programira u C#-u i Rustu i voli da crta. Osnivač BiggyStudiosa.',
      ru: 'Один из основателей NnStdios. Unity-разработчик с опытом более 6 лет. Помимо работы в Unity, программирует на C# и Rust и любит рисовать. Основатель BiggyStudios.',
      pl: 'Jeden z założycieli NnStdios. Programista Unity z ponad 6-letnim doświadczeniem. Poza Unity programuje w C# i Ruście, a do tego lubi rysować. Założyciel BiggyStudios.',
    },
    skills: ['Unity', 'C#', 'Rust', 'Blender', { en: 'Game design', sr: 'Dizajn igara', ru: 'Геймдизайн', pl: 'Projektowanie gier' }],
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
      pl: 'Grafik 3D (Blender) i programista',
    },
    avatar: '/team/eldrejko.jxl',
    bio: {
      en: 'Our Blender artist. Models the characters, props and environments in our games, with clean topology and careful UV maps so every asset is ready for texturing. Also helps with development.',
      sr: 'Naš Blender artist. Modeluje likove, rekvizite i okruženja za naše igre, sa čistom topologijom i pažljivo urađenim UV mapama, tako da je svaki model spreman za teksturisanje. Pomaže i u razvoju.',
      ru: 'Наш Blender-художник. Моделирует персонажей, предметы и окружение для наших игр с чистой топологией и аккуратными UV-развёртками, чтобы каждый ассет был готов к текстурированию. Помогает и с разработкой.',
      pl: 'Nasz grafik 3D, pracuje w Blenderze. Modeluje postacie, rekwizyty i otoczenie do naszych gier, dbając o czystą topologię i staranne mapy UV, dzięki czemu każdy model jest gotowy do teksturowania. Pomaga też w programowaniu.',
    },
    skills: [
      'Blender',
      { en: '3D modeling', sr: '3D modelovanje', ru: '3D-моделирование', pl: 'Modelowanie 3D' },
      { en: 'UV mapping', sr: 'UV mapiranje', ru: 'UV-развёртка', pl: 'Mapowanie UV' },
      { en: 'Environments', sr: 'Okruženja', ru: 'Окружение', pl: 'Otoczenie' },
    ],
  },
  {
    id: 'trowe',
    name: 'Trowe',
    role: {
      en: 'Texture artist & web developer',
      sr: 'Texture artist i web developer',
      ru: 'Художник по текстурам и веб-разработчик',
      pl: 'Grafik tekstur i web developer',
    },
    // Old Discord avatar link no longer works. Add a new image here.
    avatar: undefined,
    bio: {
      en: 'Turns untextured models into finished assets by painting textures and building materials. Also built this website.',
      sr: 'Pretvara modele bez tekstura u gotove asete: crta teksture i pravi materijale. Napravio je i ovaj sajt.',
      ru: 'Превращает модели без текстур в готовые ассеты: рисует текстуры и собирает материалы. Этот сайт тоже его работа.',
      pl: 'Zamienia modele bez tekstur w gotowe assety: maluje tekstury i tworzy materiały. Autor tej strony.',
    },
    skills: [
      { en: 'Texturing', sr: 'Teksturisanje', ru: 'Текстурирование', pl: 'Teksturowanie' },
      { en: 'Materials', sr: 'Materijali', ru: 'Материалы', pl: 'Materiały' },
      { en: 'Web development', sr: 'Izrada sajtova', ru: 'Веб-разработка', pl: 'Tworzenie stron' },
    ],
  },
])
