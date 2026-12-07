import type { Player } from './types'

export const MAX_GUESSES = 8

export function normalize(s: string): string {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()
}

/** Type-to-filter: names starting with the query first, then any word/substring match. */
export function searchPlayers(
  players: Player[],
  query: string,
  excludeIds: Set<number> = new Set(),
  limit = 8,
): Player[] {
  const q = normalize(query)
  if (!q) return []
  const starts: Player[] = []
  const contains: Player[] = []
  for (const p of players) {
    if (excludeIds.has(p.id)) continue
    const n = normalize(p.name)
    if (n.startsWith(q) || n.split(/[\s-]+/).some((w) => w.startsWith(q))) starts.push(p)
    else if (n.includes(q)) contains.push(p)
    if (starts.length >= limit) break
  }
  return [...starts, ...contains].slice(0, limit)
}

export function pickMystery(players: Player[], rand: () => number = Math.random): Player {
  const pool = players.filter((p) => p.answer_pool)
  const list = pool.length ? pool : players
  return list[Math.floor(rand() * list.length)]
}
