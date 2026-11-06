import { defineTeam } from './types'

/**
 * Team members, in display order.
 *
 * - `id` is used in a game's `team: [...]` list. The member card then shows
 *   that game automatically, so you never list projects twice.
 * - `avatar` can be any image URL or a file in /public/team/ (for example
 *   '/team/darko.webp'). If it is missing or fails to load, initials are shown.
 *   Discord avatar links break whenever someone changes their picture, so a
 *   local file is the safer choice.
 */
export const team = defineTeam([
  {
    id: 'nnra6864',
    name: 'nnra6864',
    role: {
      en: 'Founder & lead developer',
      sr: 'Osnivač i glavni developer',
      ru: 'Основатель и ведущий разработчик',
    },
    avatar: 'https://cdn.discordapp.com/avatars/576156118519119894/3c0ef3df49323117bff784525db29ec2.webp?size=512',
    bio: {
      en: 'Started NnStdios and leads development. Writes most of the gameplay code and systems in Unity and C#, designs the mechanics, and keeps each project moving from first prototype to finished build.',
      sr: 'Pokrenuo je NnStdios i vodi razvoj. Piše najveći deo gameplay koda i sistema u Unity-ju i C#-u, osmišljava mehanike i gura svaki projekat od prvog prototipa do gotove verzije.',
      ru: 'Основал NnStdios и руководит разработкой. Пишет большую часть игрового кода и систем на Unity и C#, придумывает механики и ведёт каждый проект от первого прототипа до готовой сборки.',
    },
    skills: ['Unity', 'C#', 'Game design', 'Level design', 'Team lead'],
    links: [
      { kind: 'github', url: 'https://github.com/nnra6864' },
      { kind: 'website', url: 'https://nnra6864.github.io/nnra/', label: 'Portfolio' },
    ],
  },
  {
    id: 'darko',
    name: 'Darko Jeremić',
    role: {
      en: 'Art director & co-founder',
      sr: 'Art direktor i suosnivač',
      ru: 'Арт-директор и сооснователь',
    },
    // Old Discord avatar link no longer works. Add a new image here.
    avatar: undefined,
    bio: {
      en: 'Shapes how our games look. Models characters, props and environments in Blender and Maya, with clean topology and careful UV maps so every asset is ready for texturing.',
      sr: 'Određuje kako naše igre izgledaju. Modeluje likove, propove i okruženja u Blender-u i Maya-i, sa čistom topologijom i pažljivo urađenim UV mapama, tako da je svaki model spreman za teksturisanje.',
      ru: 'Отвечает за то, как выглядят наши игры. Моделирует персонажей, пропсы и окружение в Blender и Maya, с чистой топологией и аккуратными UV-развёртками, чтобы каждый ассет был готов к текстурированию.',
    },
    skills: ['Blender', 'Maya', '3D modeling', 'UV mapping'],
  },
  {
    id: 'trowe',
    name: 'Trowe',
    role: {
      en: 'Texture artist & level designer',
      sr: 'Tekstur artist i level dizajner',
      ru: 'Текстурщик и левел-дизайнер',
    },
    // Old Discord avatar link no longer works. Add a new image here.
    avatar: undefined,
    bio: {
      en: 'Turns untextured models into finished assets by painting textures and building materials. Also lays out levels, so the spaces players move through feel good to play.',
      sr: 'Pretvara netekstuirane modele u gotove asete, crta teksture i pravi materijale. Takođe dizajnira nivoe, tako da prostori kroz koje se igrač kreće budu prijatni za igranje.',
      ru: 'Превращает модели без текстур в готовые ассеты: рисует текстуры и собирает материалы. Также строит уровни, чтобы по ним было приятно перемещаться и играть.',
    },
    skills: ['Texturing', 'Materials', 'Level design'],
  },
])
