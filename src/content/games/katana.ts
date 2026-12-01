import { defineGame } from '../types'

// This file becomes the page /games/katana
export default defineGame({
  title: 'Katana',
  tagline: {
    en: 'Cannons fire fruit across a colosseum. You slice it mid-air.',
    sr: 'Topovi ispaljuju voće preko koloseuma. Ti ga sečeš u letu.',
    ru: 'Пушки палят фруктами через весь колизей. Вы рубите их на лету.',
  },
  description: {
    en: 'Katana started as our game jam entry and grew into a bigger project. Cannons around a colosseum launch fruit into the air, and your job is to slice all of it before it lands. Watch out, because bombs fly in with the fruit.',
    sr: 'Katana je počela kao naš game jam projekat i prerasla u nešto veće. Topovi oko koloseuma ispaljuju voće u vazduh, a tvoj zadatak je da ga svo isečeš pre nego što padne. Pazi, među voćem lete i bombe.',
    ru: 'Katana начиналась как наш проект для геймджема и выросла в нечто большее. Пушки вокруг колизея выстреливают фруктами в воздух, а вам нужно разрубить их все, пока они не упали. Будьте осторожны: вместе с фруктами летят и бомбы.',
  },
  status: 'in-development',
  cover: '/games/katana/cover.jxl',
  accent: '#f5b301',
  featured: true,
  order: 1,

  year: 2025,
  engine: 'Unity',
  platforms: [{ en: 'PC', sr: 'PC', ru: 'ПК' }],
  genres: [
    { en: 'Action', sr: 'Akciona', ru: 'Экшен' },
    { en: 'Arcade', sr: 'Arkadna', ru: 'Аркада' },
  ],
  team: ['nnra6864', 'darko', 'trowe'],

  links: [
    { kind: 'git', url: 'https://git.nnstdios.com/NnStdios/Katana', label: { en: 'Source code', sr: 'Izvorni kod', ru: 'Исходный код' } },
    { kind: 'github', url: 'https://github.com/NnStdios/Katana' },
  ],

  content: [
    { type: 'heading', text: { en: 'What’s in the game', sr: 'Šta te čeka u igri', ru: 'Что вас ждёт в игре' } },
    {
      type: 'features',
      items: [
        {
          icon: 'sword',
          title: { en: 'Real cuts', sr: 'Pravi rezovi', ru: 'Честные разрезы' },
          text: {
            en: 'Fruit breaks into physics-driven pieces exactly where your blade passes through it.',
            sr: 'Voće se raspada na komade sa pravom fizikom, tačno tamo gde ga sečivo preseče.',
            ru: 'Фрукты разлетаются на куски по законам физики ровно там, где прошёл клинок.',
          },
        },
        {
          icon: 'bomb',
          title: { en: 'Bombs in the mix', sr: 'Bombe među voćem', ru: 'Бомбы среди фруктов' },
          text: {
            en: 'The cannons fire more than just fruit, so watch what you swing at.',
            sr: 'Topovi ne ispaljuju samo voće, pa dobro pazi šta sečeš.',
            ru: 'Пушки стреляют не только фруктами, так что смотрите, что рубите.',
          },
        },
        {
          icon: 'timer',
          title: { en: 'Slow motion', sr: 'Usporavanje vremena', ru: 'Замедление времени' },
          text: {
            en: 'The action slows down at the right moments so the big cuts feel heavy.',
            sr: 'Akcija se usporava u pravim trenucima, pa veliki rezovi dobijaju na težini.',
            ru: 'В нужные моменты действие замедляется, и мощные удары ощущаются весомее.',
          },
        },
        {
          icon: 'lightning',
          title: { en: 'Modifiers', sr: 'Modifikatori', ru: 'Модификаторы' },
          text: {
            en: 'Modifiers change the rules of a run, so no two attempts play the same.',
            sr: 'Modifikatori menjaju pravila, pa nijedna partija nije ista.',
            ru: 'Модификаторы меняют правила, поэтому двух одинаковых партий не бывает.',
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
          title: { en: 'Made for everyone', sr: 'Za svakoga', ru: 'Для каждого' },
          text: {
            en: 'Translated menus and fully rebindable controls.',
            sr: 'Prevedeni meniji i kontrole koje možeš potpuno da prilagodiš.',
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
        sr: 'Svaka partija se odvija u koloseumu koji smo sami modelovali i teksturisali: kameni zidovi, peščani pod, metalni kavez i topovi od kojih počinje haos.',
        ru: 'Каждая партия проходит в колизее, который мы сами смоделировали и затекстурировали: каменные стены, песчаный пол, металлическая клетка и пушки, с которых начинается хаос.',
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
            sr: 'Prva verzija Katane nastaje na game jamu.',
            ru: 'Мы делаем первую версию Katana для геймджема.',
          },
        },
        {
          date: '2025-12',
          title: { en: 'Colosseum assets', sr: 'Modeli za koloseum', ru: 'Ассеты для колизея' },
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
            sr: 'Nastavljamo rad na modifikatorima i predmetima i doterujemo detalje.',
            ru: 'Продолжаем работу над модификаторами и предметами и шлифуем детали.',
          },
        },
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: { en: 'Still in development', sr: 'Još uvek u razvoju', ru: 'Всё ещё в разработке' },
      text: {
        en: 'Katana isn’t out yet. You can follow its development on our [Git server](https://git.nnstdios.com/NnStdios/Katana).',
        sr: 'Katana još nije izašla. Razvoj možeš da pratiš na našem [Git serveru](https://git.nnstdios.com/NnStdios/Katana).',
        ru: 'Katana ещё не вышла. Следить за разработкой можно на нашем [Git-сервере](https://git.nnstdios.com/NnStdios/Katana).',
      },
    },
  ],
})
