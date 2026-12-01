import { defineGame } from '../types'

// This file becomes the page /games/katana
export default defineGame({
  title: 'Katana',
  tagline: {
    en: 'Cannons fire fruit across a colosseum. You slice it mid-air.',
    sr: 'Topovi ispaljuju voće preko koloseuma. Ti ga sečeš u letu.',
    ru: 'Пушки палят фруктами через весь колизей. Вы рубите их на лету.',
    pl: 'Armaty strzelają owocami przez całe koloseum. Ty tniesz je w locie.',
  },
  description: {
    en: 'Katana started as our game jam entry and grew into a bigger project. Cannons around a colosseum launch fruit into the air, and your job is to slice all of it before it lands. Watch out, because bombs fly in with the fruit.',
    sr: 'Katana je počela kao naš game jam projekat i prerasla u nešto veće. Topovi oko koloseuma ispaljuju voće u vazduh, a tvoj zadatak je da ga svo isečeš pre nego što padne. Pazi, među voćem lete i bombe.',
    ru: 'Katana начиналась как наш проект для геймджема и выросла в нечто большее. Пушки вокруг колизея выстреливают фруктами в воздух, а вам нужно разрубить их все, пока они не упали. Будьте осторожны: вместе с фруктами летят и бомбы.',
    pl: 'Katana zaczęła się jako nasz projekt na game jam i przerodziła się w coś większego. Armaty wokół koloseum wystrzeliwują owoce w powietrze, a twoim zadaniem jest pociąć je wszystkie, zanim spadną. Uważaj, bo razem z owocami lecą bomby.',
  },
  status: 'in-development',
  cover: '/games/katana/cover.jxl',
  accent: '#f5b301',
  featured: true,
  order: 1,

  year: 2025,
  engine: 'Unity',
  platforms: [{ en: 'PC', sr: 'PC', ru: 'ПК', pl: 'PC' }],
  genres: [
    { en: 'Action', sr: 'Akciona', ru: 'Экшен', pl: 'Akcja' },
    { en: 'Arcade', sr: 'Arkadna', ru: 'Аркада', pl: 'Zręcznościowa' },
  ],
  team: ['nnra6864', 'darko', 'trowe'],

  links: [
    { kind: 'git', url: 'https://git.nnstdios.com/NnStdios/Katana', label: { en: 'Source code', sr: 'Izvorni kod', ru: 'Исходный код', pl: 'Kod źródłowy' } },
    { kind: 'github', url: 'https://github.com/NnStdios/Katana' },
  ],

  content: [
    { type: 'heading', text: { en: 'What’s in the game', sr: 'Šta te čeka u igri', ru: 'Что вас ждёт в игре', pl: 'Co cię czeka w grze' } },
    {
      type: 'features',
      items: [
        {
          icon: 'sword',
          title: { en: 'Real cuts', sr: 'Pravi rezovi', ru: 'Честные разрезы', pl: 'Prawdziwe cięcia' },
          text: {
            en: 'Fruit breaks into physics-driven pieces exactly where your blade passes through it.',
            sr: 'Voće se raspada na komade sa pravom fizikom, tačno tamo gde ga sečivo preseče.',
            ru: 'Фрукты разлетаются на куски по законам физики ровно там, где прошёл клинок.',
            pl: 'Owoce rozpadają się na kawałki zgodnie z prawami fizyki, dokładnie tam, gdzie przejdzie ostrze.',
          },
        },
        {
          icon: 'bomb',
          title: { en: 'Bombs in the mix', sr: 'Bombe među voćem', ru: 'Бомбы среди фруктов', pl: 'Bomby wśród owoców' },
          text: {
            en: 'The cannons fire more than just fruit, so watch what you swing at.',
            sr: 'Topovi ne ispaljuju samo voće, pa dobro pazi šta sečeš.',
            ru: 'Пушки стреляют не только фруктами, так что смотрите, что рубите.',
            pl: 'Armaty strzelają nie tylko owocami, więc uważaj, co tniesz.',
          },
        },
        {
          icon: 'timer',
          title: { en: 'Slow motion', sr: 'Usporavanje vremena', ru: 'Замедление времени', pl: 'Spowolnienie czasu' },
          text: {
            en: 'The action slows down at the right moments so the big cuts feel heavy.',
            sr: 'Akcija se usporava u pravim trenucima, pa veliki rezovi dobijaju na težini.',
            ru: 'В нужные моменты действие замедляется, и мощные удары ощущаются весомее.',
            pl: 'Akcja zwalnia w odpowiednich momentach, dzięki czemu czuć siłę potężnych cięć.',
          },
        },
        {
          icon: 'lightning',
          title: { en: 'Modifiers', sr: 'Modifikatori', ru: 'Модификаторы', pl: 'Modyfikatory' },
          text: {
            en: 'Modifiers change the rules of a run, so no two attempts play the same.',
            sr: 'Modifikatori menjaju pravila, pa nijedna partija nije ista.',
            ru: 'Модификаторы меняют правила, поэтому двух одинаковых партий не бывает.',
            pl: 'Modyfikatory zmieniają zasady, więc żadna rozgrywka nie jest taka sama.',
          },
        },
        {
          icon: 'palette',
          title: { en: 'Katana skins', sr: 'Skinovi za katanu', ru: 'Скины для катаны', pl: 'Skórki katany' },
          text: {
            en: 'Gold, Galaxy, Dragon’s Breath, Carbon Fiber, Case Hardened and more.',
            sr: 'Gold, Galaxy, Dragon’s Breath, Carbon Fiber, Case Hardened i drugi.',
            ru: 'Gold, Galaxy, Dragon’s Breath, Carbon Fiber, Case Hardened и другие.',
            pl: 'Gold, Galaxy, Dragon’s Breath, Carbon Fiber, Case Hardened i inne.',
          },
        },
        {
          icon: 'translate',
          title: { en: 'Made for everyone', sr: 'Za svakoga', ru: 'Для каждого', pl: 'Dla każdego' },
          text: {
            en: 'Translated menus and fully rebindable controls.',
            sr: 'Prevedeni meniji i kontrole koje možeš potpuno da prilagodiš.',
            ru: 'Переведённые меню и полностью настраиваемое управление.',
            pl: 'Przetłumaczone menu i sterowanie, które można w pełni dostosować.',
          },
        },
      ],
    },
    { type: 'heading', text: { en: 'The arena', sr: 'Arena', ru: 'Арена', pl: 'Arena' } },
    {
      type: 'text',
      text: {
        en: 'Every run happens inside a colosseum that we modeled and textured ourselves: stone walls, a sand floor, a metal cage and the cannons that start the chaos.',
        sr: 'Svaka partija se odvija u koloseumu koji smo sami modelovali i teksturisali: kameni zidovi, peščani pod, metalni kavez i topovi od kojih počinje haos.',
        ru: 'Каждая партия проходит в колизее, который мы сами смоделировали и затекстурировали: каменные стены, песчаный пол, металлическая клетка и пушки, с которых начинается хаос.',
        pl: 'Każda rozgrywka toczy się w koloseum, które sami wymodelowaliśmy i oteksturowaliśmy: kamienne mury, piaszczyste podłoże, metalowa klatka i armaty, od których zaczyna się chaos.',
      },
    },
    { type: 'heading', text: { en: 'Progress', sr: 'Napredak', ru: 'Прогресс', pl: 'Postępy' } },
    {
      type: 'timeline',
      items: [
        {
          date: '2025-09',
          title: { en: 'Game jam entry', sr: 'Game jam projekat', ru: 'Проект для геймджема', pl: 'Projekt na game jam' },
          text: {
            en: 'The first version of Katana is built for a game jam.',
            sr: 'Prva verzija Katane nastaje na game jamu.',
            ru: 'Мы делаем первую версию Katana для геймджема.',
            pl: 'Na game jamie powstaje pierwsza wersja Katany.',
          },
        },
        {
          date: '2025-12',
          title: { en: 'Colosseum assets', sr: 'Modeli za koloseum', ru: 'Ассеты для колизея', pl: 'Assety do koloseum' },
          text: {
            en: 'New models and textures for the arena, the cage and the cannons.',
            sr: 'Novi modeli i teksture za arenu, kavez i topove.',
            ru: 'Новые модели и текстуры для арены, клетки и пушек.',
            pl: 'Nowe modele i tekstury areny, klatki i armat.',
          },
        },
        {
          date: '2026',
          title: { en: 'In development', sr: 'U razvoju', ru: 'В разработке', pl: 'W produkcji' },
          text: {
            en: 'Work continues on modifiers, items and polish.',
            sr: 'Nastavljamo rad na modifikatorima i predmetima i doterujemo detalje.',
            ru: 'Продолжаем работу над модификаторами и предметами и шлифуем детали.',
            pl: 'Dalej pracujemy nad modyfikatorami i przedmiotami i dopracowujemy szczegóły.',
          },
        },
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: { en: 'Still in development', sr: 'Još uvek u razvoju', ru: 'Всё ещё в разработке', pl: 'Wciąż w produkcji' },
      text: {
        en: 'Katana isn’t out yet. You can follow its development on our [Git server](https://git.nnstdios.com/NnStdios/Katana).',
        sr: 'Katana još nije izašla. Razvoj možeš da pratiš na našem [Git serveru](https://git.nnstdios.com/NnStdios/Katana).',
        ru: 'Katana ещё не вышла. Следить за разработкой можно на нашем [Git-сервере](https://git.nnstdios.com/NnStdios/Katana).',
        pl: 'Katana jeszcze się nie ukazała. Postępy prac możesz śledzić na naszym [serwerze Git](https://git.nnstdios.com/NnStdios/Katana).',
      },
    },
  ],
})
