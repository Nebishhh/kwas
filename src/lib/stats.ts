const KEY = 'kwas:stats'

/** Raw totals kept in this browser. */
export interface Totals {
  played: number
  wins: number
  /** Guesses used across won games only. */
  winGuesses: number
}

export interface MyStats {
  played: number
  wins: number
  winRate: number
  avgGuesses: number | null
}

const EMPTY: Totals = { played: 0, wins: 0, winGuesses: 0 }

const isCount = (n: unknown): n is number => Number.isInteger(n) && (n as number) >= 0

/** Missing or damaged data counts as no games played. */
export function parseTotals(raw: string | null): Totals {
  if (!raw) return EMPTY
  try {
    const t = JSON.parse(raw) as Partial<Totals> | null
    if (t && isCount(t.played) && isCount(t.wins) && isCount(t.winGuesses) && t.wins <= t.played) {
      return { played: t.played, wins: t.wins, winGuesses: t.winGuesses }
    }
  } catch { /* not JSON */ }
  return EMPTY
}

export function addGame(t: Totals, guessesUsed: number, won: boolean): Totals {
  return {
    played: t.played + 1,
    wins: t.wins + (won ? 1 : 0),
    winGuesses: t.winGuesses + (won ? guessesUsed : 0),
  }
}

export function toStats(t: Totals): MyStats {
  return {
    played: t.played,
    wins: t.wins,
    winRate: t.played ? t.wins / t.played : 0,
    avgGuesses: t.wins ? t.winGuesses / t.wins : null,
  }
}

/** Returns false when browser storage is unavailable. */
export function saveGame(guessesUsed: number, won: boolean): boolean {
  try {
    const next = addGame(parseTotals(localStorage.getItem(KEY)), guessesUsed, won)
    localStorage.setItem(KEY, JSON.stringify(next))
    return true
  } catch {
    return false
  }
}

export function loadStats(): MyStats {
  try {
    return toStats(parseTotals(localStorage.getItem(KEY)))
  } catch {
    return toStats(EMPTY)
  }
}
