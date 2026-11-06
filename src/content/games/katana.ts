import { defineGame } from '../types'

// This file becomes the page /games/katana
export default defineGame({
  title: 'Katana',
  tagline: {
    en: 'Cannons fire fruit across a colosseum. You cut it apart mid-air.',
    sr: 'Topovi ispaljuju voće po Koloseumu. Ti ga sečeš u letu.',
    ru: 'Пушки стреляют фруктами по Колизею. Вы режете их на лету.',
  },
  description: {
    en: 'Katana started as our game jam entry and grew into a bigger project. Cannons around a colosseum launch fruit into the air, and your job is to slice all of it before it lands, while bombs fly in with the fruit.',
    sr: 'Katana je počela kao naš game jam projekat i prerasla u nešto veće. Topovi oko Koloseuma ispaljuju voće u vazduh, a tvoj zadatak je da sve isečeš pre nego što padne, dok između voća lete i bombe.',
    ru: 'Katana начиналась как наш проект для геймджема и выросла в нечто большее. Пушки вокруг Колизея подбрасывают фрукты в воздух, и ваша задача разрезать их все до того, как они упадут. А вместе с фруктами летят бомбы.',
  },
  status: 'in-development',
  // JPEG XL first, WebP for browsers that cannot show it.
  cover: ['/games/katana/cover.jxl', '/games/katana/cover.webp'],
  accent: '#f5b301',
  featured: true,
  order: 1,

  year: 2025,
  engine: 'Unity',
  platforms: ['PC'],
  genres: [
    { en: 'Action', sr: 'Akcija', ru: 'Экшен' },
    { en: 'Arcade', sr: 'Arkadna', ru: 'Аркада' },
  ],
  team: ['nnra6864', 'darko', 'trowe'],

  links: [
    { kind: 'git', url: 'https://git.nnstdios.com/NnStdios/Katana', label: { en: 'Source code', sr: 'Izvorni kod', ru: 'Исходный код' } },
    { kind: 'github', url: 'https://github.com/NnStdios/Katana' },
  ],

  content: [
    { type: 'heading', text: { en: 'What is in the game', sr: 'Šta ima u igri', ru: 'Что есть в игре' } },
    {
      type: 'features',
      items: [
        {
          icon: 'sword',
          title: { en: 'Real cuts', sr: 'Pravi rezovi', ru: 'Настоящие разрезы' },
          text: {
            en: 'Fruit breaks into physics fragments exactly where your blade passes through it.',
            sr: 'Voće se lomi u fizičke delove tačno tamo gde ga sečivo preseče.',
            ru: 'Фрукты разлетаются на физические куски ровно там, где прошёл клинок.',
          },
        },
        {
          icon: 'bomb',
          title: { en: 'Bombs in the mix', sr: 'Bombe između voća', ru: 'Бомбы среди фруктов' },
          text: {
            en: 'The cannons do not only fire fruit, so you have to watch what you swing at.',
            sr: 'Topovi ne ispaljuju samo voće, pa moraš da paziš šta sečeš.',
            ru: 'Пушки стреляют не только фруктами, так что смотрите, по чему бьёте.',
          },
        },
        {
          icon: 'timer',
          title: { en: 'Time-scale effects', sr: 'Usporavanje vremena', ru: 'Замедление времени' },
          text: {
            en: 'The action slows down at the right moments to make the big cuts feel heavy.',
            sr: 'Akcija se usporava u pravim trenucima, pa veliki rezovi imaju težinu.',
            ru: 'В нужные моменты действие замедляется, и мощные удары ощущаются весомо.',
          },
        },
        {
          icon: 'lightning',
          title: { en: 'Modifiers', sr: 'Modifikatori', ru: 'Модификаторы' },
          text: {
            en: 'Modifiers change the rules of a run, so no two attempts play the same.',
            sr: 'Modifikatori menjaju pravila partije, pa nijedan pokušaj nije isti.',
            ru: 'Модификаторы меняют правила забега, и ни одна попытка не похожа на другую.',
          },
        },
        {
          icon: 'palette',
          title: { en: 'Katana skins', sr: 'Skinovi za katanu', ru: 'Скины для катаны' },
          text: {
            en: 'Gold, Galaxy, Dragon’s Breath, Carbon Fiber, Case Hardened and more.',
            sr: 'Gold, Galaxy, Dragon’s Breath, Carbon Fiber, Case Hardened i drugi.',
            ru: 'Gold, Galaxy, Dragon’s Breath, Carbon Fiber, Case Hardened и другие.',
          },
        },
        {
          icon: 'translate',
          title: { en: 'Made for everyone', sr: 'Za sve igrače', ru: 'Для всех игроков' },
          text: {
            en: 'Translated menus and fully rebindable controls.',
            sr: 'Prevedeni meniji i kontrole koje možeš potpuno da promeniš.',
            ru: 'Переведённые меню и полностью настраиваемое управление.',
          },
        },
      ],
    },
    { type: 'heading', text: { en: 'The arena', sr: 'Arena', ru: 'Арена' } },
    {
      type: 'text',
      text: {
        en: 'Every run happens inside a colosseum that we modeled and textured ourselves: stone walls, a sand floor, a metal cage and the cannons that start the chaos.',
        sr: 'Svaka partija se odvija u Koloseumu koji smo sami modelovali i teksturisali: kameni zidovi, pod od peska, metalni kavez i topovi koji započinju haos.',
        ru: 'Каждый забег проходит в Колизее, который мы сами смоделировали и затекстурировали: каменные стены, песчаная арена, металлическая клетка и пушки, с которых начинается хаос.',
      },
    },
    { type: 'heading', text: { en: 'Progress', sr: 'Napredak', ru: 'Прогресс' } },
    {
      type: 'timeline',
      items: [
        {
          date: '2025-09',
          title: { en: 'Game jam entry', sr: 'Game jam projekat', ru: 'Проект для геймджема' },
          text: {
            en: 'The first version of Katana is built for a game jam.',
            sr: 'Prva verzija Katane nastaje za game jam.',
            ru: 'Первая версия Katana создаётся для геймджема.',
          },
        },
        {
          date: '2025-12',
          title: { en: 'Colosseum assets', sr: 'Aseti za Koloseum', ru: 'Ассеты Колизея' },
          text: {
            en: 'New models and textures for the arena, the cage and the cannons.',
            sr: 'Novi modeli i teksture za arenu, kavez i topove.',
            ru: 'Новые модели и текстуры для арены, клетки и пушек.',
          },
        },
        {
          date: '2026',
          title: { en: 'In development', sr: 'U razvoju', ru: 'В разработке' },
          text: {
            en: 'Work continues on modifiers, items and polish.',
            sr: 'Nastavlja se rad na modifikatorima, predmetima i poliranju.',
            ru: 'Продолжается работа над модификаторами, предметами и полировкой.',
          },
        },
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: { en: 'Still in development', sr: 'Još uvek u razvoju', ru: 'Всё ещё в разработке' },
      text: {
        en: 'Katana is not out yet. You can follow the work on our [Git server](https://git.nnstdios.com/NnStdios/Katana).',
        sr: 'Katana još nije izašla. Rad možeš da pratiš na našem [Git serveru](https://git.nnstdios.com/NnStdios/Katana).',
        ru: 'Katana ещё не вышла. Следить за работой можно на нашем [Git-сервере](https://git.nnstdios.com/NnStdios/Katana).',
      },
    },
  ],
})
