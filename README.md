# NnStdios sajt

Sajt za [nnstdios.com](https://nnstdios.com). React + Vite + Tailwind v4 + shadcn/ui, sa Motion animacijama, Lenis smooth scroll-om (samo na računaru, telefoni skroluju sami) i 3D hero scenom u React Three Fiber-u. Sajt je na srpskom, engleskom, poljskom i ruskom.

## Pokretanje

Treba Node 26 ili noviji (verzija je i u `.nvmrc`).

```bash
npm install
npm run dev        # lokalni server na http://localhost:5173
npm run build      # proverava tipove i pravi dist/
npm run preview    # pregled build-a
```

## Deploy

`Dockerfile` i `compose.yaml` nisu u repou (u `.gitignore` su), oni žive na serveru:

```bash
podman compose down && podman compose up -d --build
```

`server.js` je mali Node server bez zavisnosti koji poslužuje `dist/` (`PORT`, podrazumevano 3000, healthcheck na `/healthz`). Može i bez njega: `dist/` radi na bilo kom statičkom hostingu, jer build pravi i `dist/games/<igra>/index.html` i `dist/404.html`. Docker image na serveru treba da bude `node:26-alpine`. Ako server nije `server.js`, neka šalje `image/jxl` za `.jxl` i `application/wasm` za `.wasm`.

## Gde se šta menja

Sav sadržaj je u `src/content`. Editor sam dopunjuje polja i javlja grešku ako nešto fali.

| Fajl | Šta je unutra |
| --- | --- |
| `src/content/site.ts` | Naslov i tekst na vrhu, "o nama", linkovi, podržavaoci, raniji radovi, glavna boja sajta (`accent`) |
| `src/content/team.ts` | Članovi tima |
| `src/content/games/*.ts` | Jedna igra = jedan fajl. Ime fajla je URL (`katana.ts` je `/games/katana`) |
| `src/i18n/locales/*.ts` | Tekst interfejsa (dugmad, naslovi sekcija) na sva četiri jezika |

### Prevodi

Svako tekstualno polje može biti običan string (isti na svim jezicima) ili objekat:

```ts
tagline: { sr: 'Zdravo', en: 'Hello', ru: 'Привет', pl: 'Cześć' }
```

Ako neki jezik fali, koristi se engleski, pa srpski, ruski i poljski.

### Nova igra

1. Kopiraj `src/content/games/_template.ts` u npr. `portal-shift.ts`.
2. Popuni polja. Sve opcije (galerija, video, statistike, timeline, citati...) su objašnjene u `driftlight.ts`.
3. Slike stavi u `public/games/portal-shift/` i koristi ih kao `'/games/portal-shift/cover.jxl'`.
4. Igra bez slike dobija generisan cover od naslova i boje (`accent`).

### Slike i JPEG XL

Svako polje za sliku (`cover`, `logo`, `avatar`, slike u galeriji) prima jednu putanju ili listu od najbolje ka najkompatibilnijoj:

```ts
cover: '/games/katana/cover.jxl'
cover: ['/games/katana/cover.jxl', '/games/katana/cover.webp']
```

`.jxl` radi u svakom browseru. Ako browser ne zna JPEG XL, uzima sledeći fajl iz liste, a ako ga nema, slika se dekodira u pozadini (jxl-oxide, učitava se samo tada). Animirani `.jxl` isto radi: prvo se vidi prvi frejm, pa krene animacija. JXL se pravi sa `cjxl slika.png slika.jxl -d 1` (prima i APNG i GIF). Za avatare je 384×384 dovoljno.

Sve slike na sajtu su JXL. Izuzetak je `public/brand/nn-512.png` (ikonica za telefon i slika za Discord i društvene mreže, oni ne čitaju JXL) i vektorski `favicon.svg`.

Svaka igra može da ima svoju boju (`accent: '#38c6b4'`) i cela njena stranica se tako oboji. `hidden: true` sakriva igru bez brisanja fajla, a `featured: true` je stavlja kao veliku karticu na početnoj.

### Član tima

U `team.ts` dodaj objekat sa `id`, `name`, `role`, `bio`. Ako `id` dodaš u `team: [...]` neke igre, ta igra se automatski pojavljuje na kartici člana. Za `avatar` je najbolje staviti lokalnu sliku (`/team/ime.jxl` u `public/team/`), jer se Discord linkovi pokvare kad neko promeni sliku.

## Struktura

```
src/
  content/        sadržaj (site, team, games)
  i18n/           jezici i prevodi interfejsa
  components/
    ui/           shadcn komponente
    three/        3D hero scena (NN logo + voxel polje)
    home/         sekcije početne strane
    game/         stranica igre, blokovi, galerija, video
  pages/          Home, GamePage, NotFound
```
