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

  // Short line for cards. Use { en, sr, ru, pl } to translate.
  tagline: {
    en: 'Keep the lighthouse burning on an island that won’t stay still.',
    sr: 'Ne daj da se svetionik ugasi na ostrvu koje nikad ne miruje.',
    ru: 'Не дайте маяку погаснуть на острове, который никогда не стоит на месте.',
    pl: 'Nie pozwól, by latarnia zgasła na wyspie, która nigdy nie stoi w miejscu.',
  },

  // First paragraph on the game page.
  description: {
    en: 'A calm exploration game about the last keeper of a lighthouse on a drifting island. Gather fuel, repair the lamp and guide lost ships home through the fog.',
    sr: 'Mirna istraživačka igra o poslednjem čuvaru svetionika na plutajućem ostrvu. Skupljaj gorivo, popravljaj lampu i vodi izgubljene brodove kroz maglu do kuće.',
    ru: 'Спокойная исследовательская игра о последнем смотрителе маяка на дрейфующем острове. Собирайте топливо, чините лампу и ведите заблудившиеся корабли домой сквозь туман.',
    pl: 'Spokojna gra eksploracyjna o ostatnim latarniku na dryfującej wyspie. Zbieraj paliwo, naprawiaj lampę i prowadź zagubione statki przez mgłę do domu.',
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
  platforms: [{ en: 'PC', sr: 'PC', ru: 'ПК', pl: 'PC' }, 'Steam Deck'],
  genres: [
    { en: 'Exploration', sr: 'Istraživačka', ru: 'Исследование мира', pl: 'Eksploracja' },
    { en: 'Cozy', sr: 'Opuštajuća', ru: 'Уютная', pl: 'Przytulna' },
  ],

  // Member ids from team.ts.
  team: ['nnra6864', 'darko', 'trowe'],

  // The first link is the main button. Supported kinds: steam, itch, github,
  // gitlab, git, website, youtube, discord, twitter, telegram, instagram,
  // tiktok, twitch, artstation, linkedin, soundcloud, playstore, appstore,
  // download, email.
  links: [
    { kind: 'itch', url: 'https://itch.io', label: { en: 'Play on itch.io', sr: 'Igraj na itch.io', ru: 'Играть на itch.io', pl: 'Zagraj na itch.io' } },
    {
      kind: 'steam',
      url: 'https://store.steampowered.com',
      label: { en: 'Wishlist on Steam', sr: 'Dodaj na Steam listu želja', ru: 'Добавить в желаемое в Steam', pl: 'Dodaj do listy życzeń na Steam' },
    },
    { kind: 'github', url: 'https://github.com/NnStdios' },
  ],

  // A YouTube id or link adds a "Watch trailer" button next to the links.
  // trailer: 'https://www.youtube.com/watch?v=VIDEO_ID',

  // Extra rows for the facts panel.
  facts: [
    { label: { en: 'Players', sr: 'Igrači', ru: 'Игроки', pl: 'Gracze' }, value: { en: 'Single-player', sr: 'Jedan igrač', ru: 'Один игрок', pl: 'Jeden gracz' } },
    { label: { en: 'Session length', sr: 'Trajanje partije', ru: 'Длина сессии', pl: 'Czas sesji' }, value: { en: '20–40 min', sr: '20–40 min', ru: '20–40 мин', pl: '20–40 min' } },
  ],

  // Page body. Mix and repeat blocks in any order.
  content: [
    // Bigger intro text.
    {
      type: 'text',
      lead: true,
      text: {
        en: 'Every night the island drifts somewhere new. Every morning you have to find your way back to the lamp.',
        sr: 'Svake noći ostrvo otpluta na novo mesto. Svakog jutra moraš ponovo da pronađeš put do lampe.',
        ru: 'Каждую ночь остров уносит в новое место. Каждое утро нужно заново искать дорогу к лампе.',
        pl: 'Każdej nocy wyspa dryfuje w nowe miejsce. Każdego ranka musisz na nowo odnaleźć drogę do lampy.',
      },
    },

    // A full-width image with a caption.
    {
      type: 'image',
      src: '/games/driftlight/placeholder-1015.jxl',
      alt: { en: 'Placeholder landscape', sr: 'Privremena slika pejzaža', ru: 'Временное изображение пейзажа', pl: 'Tymczasowe zdjęcie krajobrazu' },
      caption: {
        en: 'Placeholder image. Replace with a screenshot.',
        sr: 'Privremena slika. Zameni je snimkom ekrana iz igre.',
        ru: 'Временное изображение. Замените его скриншотом.',
        pl: 'Tymczasowy obraz. Zastąp go zrzutem ekranu z gry.',
      },
      wide: true,
    },

    { type: 'heading', text: { en: 'How it plays', sr: 'Kako se igra', ru: 'Игровой процесс', pl: 'Rozgrywka' } },

    // Text supports **bold**, *italic*, `code` and [links](https://example.com).
    // An empty line starts a new paragraph.
    {
      type: 'text',
      text: {
        en: 'Your day is split in two. By day you explore the island, collect **driftwood and oil**, and fix whatever the last storm broke.\n\nAt night you climb the tower and keep the light steady. Ships only follow a lamp they can *trust*.',
        sr: 'Dan je podeljen na dva dela. Danju istražuješ ostrvo, skupljaš **naplavljeno drvo i ulje** i popravljaš sve što je poslednja oluja polomila.\n\nNoću se penješ na kulu i paziš da svetlo gori ravnomerno. Brodovi prate samo svetlo kojem mogu da *veruju*.',
        ru: 'День делится на две части. Днём вы исследуете остров, собираете **плавник и масло** и чините то, что сломал последний шторм.\n\nНочью вы поднимаетесь на башню и следите, чтобы свет горел ровно. Корабли идут только на тот огонь, которому могут *доверять*.',
        pl: 'Doba dzieli się na dwie części. W dzień eksplorujesz wyspę, zbierasz **wyrzucone na brzeg drewno oraz olej** i naprawiasz wszystko, co zniszczył ostatni sztorm.\n\nW nocy wchodzisz na wieżę i pilnujesz, by światło paliło się równo. Statki płyną tylko za światłem, któremu mogą *zaufać*.',
      },
    },

    // Icon grid. Icon names: see IconName in src/content/types.ts.
    {
      type: 'features',
      items: [
        {
          icon: 'compass',
          title: { en: 'A new map every night', sr: 'Nova mapa svake noći', ru: 'Новая карта каждую ночь', pl: 'Nowa mapa każdej nocy' },
          text: {
            en: 'The coastline shifts while you sleep.',
            sr: 'Obala se menja dok spavaš.',
            ru: 'Береговая линия меняется, пока вы спите.',
            pl: 'Linia brzegowa zmienia się, gdy śpisz.',
          },
        },
        {
          icon: 'lighthouse',
          title: { en: 'Tend the lamp', sr: 'Brini o lampi', ru: 'Следите за лампой', pl: 'Dbaj o lampę' },
          text: {
            en: 'Fuel, lenses and clockwork all need care.',
            sr: 'Gorivo, sočiva i mehanizam zahtevaju negu.',
            ru: 'Топливо, линзы и механизм требуют ухода.',
            pl: 'Paliwo, soczewki i mechanizm wymagają troski.',
          },
        },
        {
          icon: 'waves',
          title: { en: 'Read the sea', sr: 'Čitaj more', ru: 'Читайте море', pl: 'Czytaj morze' },
          text: {
            en: 'Fog, tides and storms decide who makes it home.',
            sr: 'Magla, plima i oluje odlučuju ko će stići kući.',
            ru: 'Туман, приливы и штормы решают, кто доберётся домой.',
            pl: 'Mgła, pływy i sztormy decydują o tym, kto wróci do domu.',
          },
        },
      ],
    },

    // Big numbers.
    {
      type: 'stats',
      items: [
        { value: '1', label: { en: 'island', sr: 'ostrvo', ru: 'остров', pl: 'wyspa' } },
        { value: '30+', label: { en: 'nights to survive', sr: 'noći koje treba preživeti', ru: 'ночей, которые нужно пережить', pl: 'nocy do przetrwania' } },
        { value: '12', label: { en: 'ships to guide home', sr: 'brodova koje treba dovesti kući', ru: 'кораблей, которые нужно привести домой', pl: 'statków do sprowadzenia do domu' } },
      ],
    },

    // Image grid. Click any image to open it larger. columns: 2 or 3.
    {
      type: 'gallery',
      columns: 3,
      images: [
        { src: '/games/driftlight/placeholder-1036.jxl', alt: { en: 'Placeholder image', sr: 'Privremena slika', ru: 'Временное изображение', pl: 'Tymczasowy obraz' } },
        { src: '/games/driftlight/placeholder-1039.jxl', alt: { en: 'Placeholder image', sr: 'Privremena slika', ru: 'Временное изображение', pl: 'Tymczasowy obraz' } },
        { src: '/games/driftlight/placeholder-1018.jxl', alt: { en: 'Placeholder image', sr: 'Privremena slika', ru: 'Временное изображение', pl: 'Tymczasowy obraz' } },
      ],
    },

    // YouTube video. Takes an id or a full link. Loads only after a click.
    {
      type: 'video',
      youtube: 'jNQXAC9IVRw',
      caption: {
        en: 'Placeholder video. Replace with your trailer.',
        sr: 'Privremeni video. Zameni ga trejlerom.',
        ru: 'Временное видео. Замените его трейлером.',
        pl: 'Tymczasowy film. Zastąp go zwiastunem.',
      },
    },

    // Quote with an author.
    {
      type: 'quote',
      text: {
        en: 'We wanted a game you could play with a cup of tea on a rainy evening.',
        sr: 'Hteli smo igru koju možeš da igraš kišne večeri, uz šolju čaja.',
        ru: 'Мы хотели сделать игру, в которую можно играть дождливым вечером за чашкой чая.',
        pl: 'Chcieliśmy stworzyć grę, w którą można zagrać w deszczowy wieczór przy filiżance herbaty.',
      },
      author: 'nnra6864',
      role: { en: 'Lead developer', sr: 'Glavni developer', ru: 'Ведущий разработчик', pl: 'Główny programista' },
    },

    { type: 'divider' },

    { type: 'heading', text: { en: 'Roadmap', sr: 'Plan razvoja', ru: 'План разработки', pl: 'Plan rozwoju' } },

    // Dated milestones.
    {
      type: 'timeline',
      items: [
        {
          date: '2026-03',
          title: { en: 'First prototype', sr: 'Prvi prototip', ru: 'Первый прототип', pl: 'Pierwszy prototyp' },
          text: {
            en: 'Day and night loop with a working lamp.',
            sr: 'Smena dana i noći i lampa koja radi.',
            ru: 'Смена дня и ночи и работающая лампа.',
            pl: 'Cykl dnia i nocy oraz działająca lampa.',
          },
        },
        {
          date: '2026-08',
          title: { en: 'Drifting island', sr: 'Plutajuće ostrvo', ru: 'Дрейфующий остров', pl: 'Dryfująca wyspa' },
          text: {
            en: 'Procedural coastline that changes every night.',
            sr: 'Proceduralna obala koja se menja svake noći.',
            ru: 'Процедурная береговая линия, которая меняется каждую ночь.',
            pl: 'Proceduralna linia brzegowa, która zmienia się każdej nocy.',
          },
        },
        { date: '2027', title: { en: 'Demo', sr: 'Demo', ru: 'Демоверсия', pl: 'Demo' } },
      ],
    },

    // Simple bullet list.
    {
      type: 'list',
      items: [
        { en: 'Controller support', sr: 'Podrška za kontroler', ru: 'Поддержка геймпада', pl: 'Obsługa kontrolera' },
        {
          en: 'Serbian, English, Polish and Russian translations',
          sr: 'Prevodi na srpski, engleski, poljski i ruski',
          ru: 'Переводы на сербский, английский, польский и русский',
          pl: 'Tłumaczenia na serbski, angielski, polski i rosyjski',
        },
        { en: 'Photo mode', sr: 'Foto-režim', ru: 'Фоторежим', pl: 'Tryb fotograficzny' },
      ],
    },

    // Highlighted note. tone: info | warning | success
    {
      type: 'callout',
      tone: 'warning',
      title: { en: 'This is an example', sr: 'Ovo je primer', ru: 'Это пример', pl: 'To jest przykład' },
      text: {
        en: 'Driftlight is a sample page that shows what a game page can contain. See `src/content/games/driftlight.ts`.',
        sr: 'Driftlight je primer koji pokazuje šta sve stranica igre može da sadrži. Pogledaj `src/content/games/driftlight.ts`.',
        ru: 'Driftlight служит примером того, что может быть на странице игры. См. `src/content/games/driftlight.ts`.',
        pl: 'Driftlight to przykład pokazujący, co może się znaleźć na stronie gry. Zobacz `src/content/games/driftlight.ts`.',
      },
    },

    // Any iframe, for example an itch.io widget:
    // { type: 'embed', src: 'https://itch.io/embed/123456', title: 'Driftlight on itch.io', height: 167 },
  ],
})
