import { defineGame } from '../types'

/**
 * EXAMPLE GAME
 * ------------
 * This is a made-up game that shows every option a game page supports.
 * Copy what you need into your own game files, then delete this file
 * (or set `hidden: true` to keep it around without showing it).
 *
 * The photos below are placeholders (from picsum.photos). Replace them with
 * real screenshots in /public/games/driftlight/.
 */
export default defineGame({
  // Not translated, shown as-is everywhere.
  title: 'Driftlight',

  // Short line for cards. Use { en, sr, ru } to translate.
  tagline: {
    en: 'Keep the lighthouse burning on an island that will not stay still.',
    sr: 'Održi svetionik upaljenim na ostrvu koje ne miruje.',
    ru: 'Не дайте маяку погаснуть на острове, который никогда не стоит на месте.',
  },

  // First paragraph on the game page.
  description: {
    en: 'A calm exploration game about the last keeper of a lighthouse on a drifting island. Gather fuel, repair the lamp and guide lost ships home through the fog.',
    sr: 'Mirna igra istraživanja o poslednjem čuvaru svetionika na ostrvu koje pluta. Skupljaj gorivo, popravljaj lampu i vodi izgubljene brodove kući kroz maglu.',
    ru: 'Спокойная игра-исследование о последнем смотрителе маяка на дрейфующем острове. Собирайте топливо, чините лампу и проводите заблудившиеся корабли домой сквозь туман.',
  },

  // released | in-development | prototype | game-jam | concept | on-hold
  status: 'concept',

  // No `cover` here on purpose: the site draws a styled cover from the title
  // and accent color. Add one like this when you have art:
  // cover: '/games/driftlight/cover.jxl',
  // JPEG XL works everywhere on its own. A list adds a fallback that loads faster in older browsers:
  // cover: ['/games/driftlight/cover.jxl', '/games/driftlight/cover.webp'],

  // Optional logo image shown over the cover on the game page.
  // logo: '/games/driftlight/logo.jxl',

  // The whole game page takes on this color (red like a lighthouse stripe).
  accent: '#ff6b5e',

  featured: false,
  hidden: false,
  order: 2,

  year: 2026,
  engine: 'Unity',
  platforms: ['PC', 'Steam Deck'],
  genres: [
    { en: 'Exploration', sr: 'Istraživanje', ru: 'Исследование' },
    { en: 'Cozy', sr: 'Opuštajuća', ru: 'Уютная' },
  ],

  // Member ids from team.ts.
  team: ['nnra6864', 'darko', 'trowe'],

  // The first link is the main button. Supported kinds: steam, itch, github,
  // gitlab, git, website, youtube, discord, twitter, telegram, instagram,
  // tiktok, twitch, artstation, linkedin, soundcloud, playstore, appstore,
  // download, email.
  links: [
    { kind: 'itch', url: 'https://itch.io', label: { en: 'Play on itch.io', sr: 'Igraj na itch.io', ru: 'Играть на itch.io' } },
    {
      kind: 'steam',
      url: 'https://store.steampowered.com',
      label: { en: 'Wishlist on Steam', sr: 'Dodaj na Steam listu želja', ru: 'В желаемое Steam' },
    },
    { kind: 'github', url: 'https://github.com/NnStdios' },
  ],

  // A YouTube id or link adds a "Watch trailer" button next to the links.
  // trailer: 'https://www.youtube.com/watch?v=VIDEO_ID',

  // Extra rows for the facts panel.
  facts: [
    { label: { en: 'Players', sr: 'Igrači', ru: 'Игроки' }, value: { en: 'Single-player', sr: 'Jedan igrač', ru: 'Одиночная игра' } },
    { label: { en: 'Session', sr: 'Partija', ru: 'Сессия' }, value: { en: '20 to 40 min', sr: '20 do 40 min', ru: '20-40 мин' } },
  ],

  // Page body. Mix and repeat blocks in any order.
  content: [
    // Bigger intro text.
    {
      type: 'text',
      lead: true,
      text: {
        en: 'Every night the island drifts somewhere new. Every morning you have to find your way back to the lamp.',
        sr: 'Svake noći ostrvo odpluta na novo mesto. Svakog jutra moraš ponovo da pronađeš put do lampe.',
        ru: 'Каждую ночь остров уносит в новое место. Каждое утро нужно заново искать дорогу к лампе.',
      },
    },

    // A full-width image with a caption.
    {
      type: 'image',
      src: '/games/driftlight/placeholder-1015.jxl',
      alt: { en: 'Placeholder landscape', sr: 'Privremena slika pejzaža', ru: 'Временное изображение пейзажа' },
      caption: {
        en: 'Placeholder image. Replace with a screenshot.',
        sr: 'Privremena slika. Zameni je snimkom ekrana.',
        ru: 'Временное изображение. Замените скриншотом.',
      },
      wide: true,
    },

    { type: 'heading', text: { en: 'How it plays', sr: 'Kako se igra', ru: 'Как играется' } },

    // Text supports **bold**, *italic*, `code` and [links](https://example.com).
    // An empty line starts a new paragraph.
    {
      type: 'text',
      text: {
        en: 'Your day is split in two. In daylight you explore the island, collect **driftwood and oil**, and fix whatever the last storm broke.\n\nAt night you climb the tower and keep the light steady. Ships only follow a lamp they can *trust*.',
        sr: 'Dan ti je podeljen na dva dela. Danju istražuješ ostrvo, skupljaš **naplavljeno drvo i ulje** i popravljaš ono što je poslednja oluja polomila.\n\nNoću se penješ na kulu i održavaš svetlo stabilnim. Brodovi prate samo lampu kojoj mogu da *veruju*.',
        ru: 'День делится на две части. При свете вы исследуете остров, собираете **плавник и масло** и чините то, что сломал последний шторм.\n\nНочью вы поднимаетесь на башню и держите свет ровным. Корабли идут только на тот огонь, которому могут *доверять*.',
      },
    },

    // Icon grid. Icon names: see IconName in src/content/types.ts.
    {
      type: 'features',
      items: [
        {
          icon: 'compass',
          title: { en: 'A new map every night', sr: 'Nova mapa svake noći', ru: 'Новая карта каждую ночь' },
          text: {
            en: 'The coastline shifts while you sleep.',
            sr: 'Obala se menja dok spavaš.',
            ru: 'Береговая линия меняется, пока вы спите.',
          },
        },
        {
          icon: 'lighthouse',
          title: { en: 'Tend the lamp', sr: 'Čuvaj lampu', ru: 'Следите за лампой' },
          text: {
            en: 'Fuel, lenses and clockwork all need care.',
            sr: 'Gorivo, sočiva i mehanizam traže pažnju.',
            ru: 'Топливо, линзы и механизм требуют ухода.',
          },
        },
        {
          icon: 'waves',
          title: { en: 'Read the sea', sr: 'Čitaj more', ru: 'Читайте море' },
          text: {
            en: 'Fog, tides and storms decide who makes it home.',
            sr: 'Magla, plima i oluje odlučuju ko stiže kući.',
            ru: 'Туман, приливы и штормы решают, кто доберётся домой.',
          },
        },
      ],
    },

    // Big numbers.
    {
      type: 'stats',
      items: [
        { value: '1', label: { en: 'island', sr: 'ostrvo', ru: 'остров' } },
        { value: '30+', label: { en: 'nights to survive', sr: 'noći za preživeti', ru: 'ночей, которые нужно пережить' } },
        { value: '12', label: { en: 'ships to guide home', sr: 'brodova za vratiti kući', ru: 'кораблей, которые нужно вернуть домой' } },
      ],
    },

    // Image grid. Click any image to open it larger. columns: 2 or 3.
    {
      type: 'gallery',
      columns: 3,
      images: [
        { src: '/games/driftlight/placeholder-1036.jxl', alt: 'Placeholder' },
        { src: '/games/driftlight/placeholder-1039.jxl', alt: 'Placeholder' },
        { src: '/games/driftlight/placeholder-1018.jxl', alt: 'Placeholder' },
      ],
    },

    // YouTube video. Takes an id or a full link. Loads only after a click.
    {
      type: 'video',
      youtube: 'jNQXAC9IVRw',
      caption: {
        en: 'Placeholder video. Replace with your trailer.',
        sr: 'Privremeni video. Zameni ga trejlerom.',
        ru: 'Временное видео. Замените трейлером.',
      },
    },

    // Quote with an author.
    {
      type: 'quote',
      text: {
        en: 'We wanted a game you could play with a cup of tea on a rainy evening.',
        sr: 'Hteli smo igru koju možeš da igraš uz šolju čaja u kišno veče.',
        ru: 'Мы хотели игру, в которую можно играть с чашкой чая дождливым вечером.',
      },
      author: 'nnra6864',
      role: { en: 'Lead developer', sr: 'Glavni developer', ru: 'Ведущий разработчик' },
    },

    { type: 'divider' },

    { type: 'heading', text: { en: 'Roadmap', sr: 'Plan razvoja', ru: 'План разработки' } },

    // Dated milestones.
    {
      type: 'timeline',
      items: [
        {
          date: '2026-03',
          title: { en: 'First prototype', sr: 'Prvi prototip', ru: 'Первый прототип' },
          text: {
            en: 'Day and night loop with a working lamp.',
            sr: 'Smena dana i noći sa lampom koja radi.',
            ru: 'Смена дня и ночи и работающая лампа.',
          },
        },
        {
          date: '2026-08',
          title: { en: 'Drifting island', sr: 'Ostrvo koje pluta', ru: 'Дрейфующий остров' },
          text: {
            en: 'Procedural coastline that changes every night.',
            sr: 'Proceduralna obala koja se menja svake noći.',
            ru: 'Процедурная береговая линия, которая меняется каждую ночь.',
          },
        },
        { date: '2027', title: { en: 'Demo', sr: 'Demo', ru: 'Демо' } },
      ],
    },

    // Simple bullet list.
    {
      type: 'list',
      items: [
        { en: 'Controller support', sr: 'Podrška za kontroler', ru: 'Поддержка геймпада' },
        {
          en: 'Serbian, English and Russian translations',
          sr: 'Prevodi na srpski, engleski i ruski',
          ru: 'Переводы на сербский, английский и русский',
        },
        { en: 'Photo mode', sr: 'Foto režim', ru: 'Фоторежим' },
      ],
    },

    // Highlighted note. tone: info | warning | success
    {
      type: 'callout',
      tone: 'warning',
      title: { en: 'This is an example', sr: 'Ovo je primer', ru: 'Это пример' },
      text: {
        en: 'Driftlight is a sample page that shows what a game page can contain. See `src/content/games/driftlight.ts`.',
        sr: 'Driftlight je primer stranice koji pokazuje šta stranica igre može da sadrži. Pogledaj `src/content/games/driftlight.ts`.',
        ru: 'Driftlight: пример страницы, который показывает, что может быть на странице игры. См. `src/content/games/driftlight.ts`.',
      },
    },

    // Any iframe, for example an itch.io widget:
    // { type: 'embed', src: 'https://itch.io/embed/123456', title: 'Driftlight on itch.io', height: 167 },
  ],
})
