/**
 * Content types for the whole site.
 *
 * You normally never edit this file. Edit the content files instead:
 *   src/content/site.ts       studio info, socials, supporters, earlier work
 *   src/content/team.ts       team members
 *   src/content/games/*.ts    one file per game (the file name is the URL)
 *
 * Your editor will autocomplete every field and warn you about typos.
 */

import type { ImageSource } from '@/lib/image'
export type { ImageSource }

export const LANGS = ['sr', 'en', 'pl', 'ru'] as const
export type Lang = (typeof LANGS)[number]

/**
 * Text that can be translated.
 *
 *   'Same text in every language'
 *   { en: 'Hello', sr: 'Zdravo', ru: 'Привет', pl: 'Cześć' }
 *
 * Missing languages fall back to English, then Serbian, Russian and Polish.
 */
export type Text = string | Partial<Record<Lang, string>>

/** Every link type gets its own icon and default label. */
export type LinkKind =
  | 'steam'
  | 'itch'
  | 'github'
  | 'gitlab'
  | 'git'
  | 'website'
  | 'youtube'
  | 'discord'
  | 'twitter'
  | 'telegram'
  | 'instagram'
  | 'tiktok'
  | 'twitch'
  | 'artstation'
  | 'linkedin'
  | 'soundcloud'
  | 'playstore'
  | 'appstore'
  | 'download'
  | 'email'

export interface LinkItem {
  kind: LinkKind
  url: string
  /** Optional custom label. Defaults to the platform name. */
  label?: Text
}

/** Icons available for `features` blocks and facts. */
export type IconName =
  | 'sword'
  | 'lightning'
  | 'flame'
  | 'bomb'
  | 'target'
  | 'clock'
  | 'timer'
  | 'trophy'
  | 'gamepad'
  | 'keyboard'
  | 'palette'
  | 'paint'
  | 'cube'
  | 'music'
  | 'speaker'
  | 'users'
  | 'globe'
  | 'map'
  | 'compass'
  | 'mountains'
  | 'lighthouse'
  | 'waves'
  | 'moon'
  | 'sun'
  | 'eye'
  | 'heart'
  | 'skull'
  | 'star'
  | 'sparkle'
  | 'puzzle'
  | 'code'
  | 'wrench'
  | 'translate'

export type GameStatus = 'released' | 'in-development' | 'prototype' | 'game-jam' | 'concept' | 'on-hold'

/**
 * Content blocks for the game page. Put them in any order.
 *
 * `text` supports a little formatting:
 *   **bold**, *italic*, `code`, [link text](https://example.com)
 *   An empty line starts a new paragraph.
 */
export type Block =
  | { type: 'heading'; text: Text }
  | { type: 'text'; text: Text; lead?: boolean }
  | { type: 'image'; src: ImageSource; alt?: Text; caption?: Text; wide?: boolean }
  | {
      type: 'gallery'
      images: { src: ImageSource; alt?: Text; caption?: Text }[]
      columns?: 2 | 3
    }
  | { type: 'video'; youtube: string; caption?: Text }
  | { type: 'features'; items: { icon?: IconName; title: Text; text: Text }[] }
  | { type: 'stats'; items: { value: string; label: Text }[] }
  | { type: 'quote'; text: Text; author?: Text; role?: Text }
  | { type: 'callout'; text: Text; title?: Text; tone?: 'info' | 'warning' | 'success' }
  | { type: 'timeline'; items: { date: string; title: Text; text?: Text }[] }
  | { type: 'list'; items: Text[] }
  | { type: 'embed'; src: string; title: string; height?: number }
  | { type: 'divider' }

export interface Game {
  /** Game title. Usually not translated. */
  title: string
  /** One short line shown on cards. Keep it under ~12 words. */
  tagline: Text
  /** A short paragraph shown at the top of the game page. */
  description: Text
  status: GameStatus

  /**
   * Cover art, ideally 16:9 or wider. Put files in /public/games/<slug>/.
   * Any image works, JPEG XL included. A list picks the first format the
   * browser can show: ['/games/x/cover.jxl', '/games/x/cover.webp']
   */
  cover?: ImageSource
  /** Optional logo shown on top of the cover on the game page. */
  logo?: ImageSource
  /**
   * Accent color for this game's page (hex). The whole page, including
   * buttons and highlights, takes on this color. Defaults to the site accent.
   */
  accent?: string

  /** Show as the large featured card on the home page. */
  featured?: boolean
  /** Hide from the site without deleting the file. */
  hidden?: boolean
  /** Lower numbers come first. Games without order go last, newest first. */
  order?: number

  year?: number | string
  engine?: string
  platforms?: Text[]
  genres?: Text[]
  /** Member ids from team.ts. Their cards will link to this game. */
  team?: string[]
  /** Store pages, repos, downloads... The first one becomes the main button. */
  links?: LinkItem[]
  /** YouTube id or URL. Adds a "Watch trailer" button. */
  trailer?: string
  /** Extra facts in the game sidebar. */
  facts?: { label: Text; value: Text }[]
  /** The body of the game page. */
  content?: Block[]
}

export interface GameEntry extends Game {
  /** Taken from the file name: games/katana.ts -> "katana" */
  slug: string
}

export interface Member {
  /** Short unique id used in game `team` lists. */
  id: string
  name: string
  role: Text
  /** Image URL or a file in /public/team/ (.jxl works too). Shows initials if missing or broken. */
  avatar?: ImageSource
  bio: Text
  skills?: Text[]
  links?: LinkItem[]
}

export interface EarlierProject {
  title: string
  text: Text
  /** Award or achievement, shown as a highlight. */
  award?: Text
  year?: number | string
  url?: string
}

export interface SiteConfig {
  name: string
  /** Full name, shown in the footer and about section. */
  fullName: string
  url: string
  /** Main accent color for the whole site (hex). */
  accent: string
  hero: { title: Text; text: Text }
  about: { statement: Text; details: Text }
  /** Main community link, used for the big button near the bottom. */
  community?: LinkItem
  socials: LinkItem[]
  supporters: string[]
  earlierWork: EarlierProject[]
  email?: string
}

/** Helpers that give you autocomplete in content files. */
export const defineGame = (game: Game) => game
export const defineSite = (site: SiteConfig) => site
export const defineTeam = (team: Member[]) => team
