import { defineGame } from '../types'

/**
 * Minimal game template.
 *
 * 1. Copy this file and rename it, e.g. games/portal-shift.ts
 *    (the file name becomes the URL: /games/portal-shift).
 * 2. Fill in the fields. Your editor autocompletes the rest.
 * 3. Put images in /public/games/portal-shift/ and use '/games/portal-shift/cover.jxl'.
 *
 * Files starting with "_" are ignored by the site.
 * For every available option, see games/driftlight.ts.
 */
export default defineGame({
  title: 'New game',
  tagline: { en: 'One short line about the game.', sr: 'Jedna kratka rečenica o igri.', ru: 'Одна короткая фраза об игре.', pl: 'Jedno krótkie zdanie o grze.' },
  description: {
    en: 'A short paragraph for the top of the page.',
    sr: 'Kratak pasus za vrh stranice.',
    ru: 'Короткий абзац в начале страницы.',
    pl: 'Krótki akapit na początek strony.',
  },
  status: 'prototype',
  engine: 'Unity',
  team: ['nnra6864'],
  content: [],
})
