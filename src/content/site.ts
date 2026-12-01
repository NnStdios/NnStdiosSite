import { defineSite } from './types'

/**
 * Studio-wide content. Text fields accept a plain string or
 * { sr: '...', en: '...', ru: '...', pl: '...' } for translations.
 */
export const site = defineSite({
  name: 'NnStdios',
  fullName: 'No Name Studios',
  url: 'https://nnstdios.com',

  // Main accent color for the whole site. Change this one value to re-theme.
  accent: '#3db5f5',

  hero: {
    title: {
      en: 'No name. Just games.',
      sr: 'Bez imena. Samo igre.',
      ru: 'Без имени. Только игры.',
      pl: 'Bez nazwy. Same gry.',
    },
    text: {
      en: 'A small independent team of Unity developers making 3D games for PC, from game jam ideas to finished projects.',
      sr: 'Mali nezavisni tim Unity developera koji pravi 3D igre za PC, od ideja sa game jamova do završenih projekata.',
      ru: 'Небольшая независимая команда Unity-разработчиков. Делаем 3D-игры для ПК: от идей с геймджемов до готовых проектов.',
      pl: 'Mały niezależny zespół programistów Unity, który tworzy gry 3D na PC: od pomysłów z game jamów po gotowe projekty.',
    },
  },

  about: {
    statement: {
      en: 'NnStdios is short for No Name Studios. We are a small team of Unity developers, each with more than three years of experience. We focus on 3D games for PC, and we have built 2D and mobile games along the way.',
      sr: 'NnStdios je skraćeno od No Name Studios. Mi smo mali tim Unity developera i svako od nas ima više od tri godine iskustva. Fokusirani smo na 3D igre za PC, a usput smo pravili i 2D i mobilne igre.',
      ru: 'NnStdios расшифровывается как No Name Studios. Мы небольшая команда Unity-разработчиков, и у каждого из нас больше трёх лет опыта. В основном мы делаем 3D-игры для ПК, но за плечами у нас есть и 2D-игры, и мобильные проекты.',
      pl: 'NnStdios to skrót od No Name Studios. Jesteśmy małym zespołem programistów Unity i każdy z nas ma ponad trzy lata doświadczenia. Skupiamy się na grach 3D na PC, ale mamy też na koncie gry 2D i mobilne.',
    },
    details: {
      en: 'Have a question, a game jam in mind, or a project you want to build together? Reach out. We’re always glad to work with new people.',
      sr: 'Imaš pitanje, game jam na umu ili projekat na kom bismo mogli da radimo zajedno? Javi se, uvek rado radimo s novim ljudima.',
      ru: 'Есть вопрос, геймджем на примете или проект, который хочется сделать вместе? Пишите, мы всегда рады поработать с новыми людьми.',
      pl: 'Masz pytanie, game jam na oku albo projekt, który możemy zrobić razem? Napisz do nas, zawsze chętnie współpracujemy z nowymi ludźmi.',
    },
  },

  // Optional: the main place people can talk to you. Shown as a big button
  // near the bottom of the home page. Example:
  // community: { kind: 'discord', url: 'https://discord.gg/your-invite' },

  // Optional: shown in the contact section when set.
  // email: 'hello@nnstdios.com',

  socials: [
    { kind: 'github', url: 'https://github.com/NnStdios' },
    { kind: 'git', url: 'https://git.nnstdios.com/NnStdios', label: 'git.nnstdios.com' },
    { kind: 'gitlab', url: 'https://gitlab.com/nnstdios' },
  ],

  // Names shown in the supporters strip. The section hides itself while this is empty.
  // Example: supporters: ['Ana', 'Marko'],
  supporters: [],

  earlierWork: [
    {
      title: 'Hopeless',
      year: 2023,
      award: { en: '1st place, MET Talents 2023', sr: '1. mesto, MET Talents 2023', ru: '1-е место, MET Talents 2023', pl: '1. miejsce, MET Talents 2023' },
      text: {
        en: 'A compact, polished game built entirely in Unity.',
        sr: 'Kompaktna i uglađena igra, u potpunosti napravljena u Unityju.',
        ru: 'Компактная и аккуратно оформленная игра, целиком сделанная в Unity.',
        pl: 'Niewielka, dopracowana gra stworzona w całości w Unity.',
      },
      url: 'https://nnra6864.github.io/nnra/?page=Projects&project=22',
    },
    {
      title: 'Save The Nord',
      year: 2022,
      award: { en: 'Finalist, RAF Challenge 2022', sr: 'Finalista, RAF Challenge 2022', ru: 'Финалист RAF Challenge 2022', pl: 'Finalista RAF Challenge 2022' },
      text: {
        en: 'Rich UI interactions and a story about keeping nature and science in balance.',
        sr: 'Bogata interakcija sa interfejsom i priča o ravnoteži između prirode i nauke.',
        ru: 'Насыщенный интерактивный интерфейс и история о балансе между природой и наукой.',
        pl: 'Rozbudowany, interaktywny interfejs i opowieść o równowadze między naturą a nauką.',
      },
      url: 'https://nnra6864.github.io/nnra/?page=Projects&project=21',
    },
    {
      title: 'ChronoScape',
      text: {
        en: 'A good-looking Flappy Bird remake with time control and lightning you can blow up.',
        sr: 'Lep rimejk igre Flappy Bird sa upravljanjem vremenom i munjama koje možeš da razneseš.',
        ru: 'Красивый ремейк Flappy Bird с управлением временем и молниями, которые можно взрывать.',
        pl: 'Ładny remake Flappy Bird z manipulacją czasem i piorunami, które można wysadzać.',
      },
      url: 'https://nnra6864.github.io/nnra/?page=Projects&project=24',
    },
  ],
})
