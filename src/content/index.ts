import type { Game, GameEntry, Member } from './types'
import { team } from './team'

export { site } from './site'
export { team }

// Every file in ./games becomes a game. Files starting with "_" are skipped.
const modules = import.meta.glob<Game>(['./games/*.ts', '!./games/_*.ts'], {
  eager: true,
  import: 'default',
})

const statusRank: Record<Game['status'], number> = {
  released: 0,
  'in-development': 1,
  'game-jam': 2,
  prototype: 3,
  concept: 4,
  'on-hold': 5,
}

export const games: GameEntry[] = Object.entries(modules)
  .map(([path, game]) => ({ ...game, slug: path.split('/').pop()!.replace(/\.ts$/, '') }))
  .filter((g) => !g.hidden)
  .sort((a, b) => {
    const oa = a.order ?? Number.POSITIVE_INFINITY
    const ob = b.order ?? Number.POSITIVE_INFINITY
    if (oa !== ob) return oa - ob
    if (statusRank[a.status] !== statusRank[b.status]) return statusRank[a.status] - statusRank[b.status]
    return Number(b.year ?? 0) - Number(a.year ?? 0)
  })

export const getGame = (slug: string) => games.find((g) => g.slug === slug)

export const getMember = (id: string) => team.find((m) => m.id === id)

export const gamesByMember = (id: string) => games.filter((g) => g.team?.includes(id))

export const membersOfGame = (game: Game): Member[] => (game.team ?? []).map(getMember).filter((m): m is Member => Boolean(m))

// Catch typos in team ids while developing.
if (import.meta.env.DEV) {
  for (const g of games) {
    for (const id of g.team ?? []) {
      if (!getMember(id)) console.warn(`[content] Game "${g.title}" lists unknown team member "${id}".`)
    }
  }
}
