import { supabase } from './supabase'

export interface LeaderboardRow {
  username: string
  wins: number
  avg_guesses: number
}

export interface MyStats {
  played: number
  wins: number
  winRate: number
  avgGuesses: number | null
}

export async function saveGame(playerId: number, guessesUsed: number, won: boolean): Promise<boolean> {
  if (!supabase) return false
  const { error } = await supabase
    .from('games')
    .insert({ player_id: playerId, guesses_used: guessesUsed, won })
  return !error
}

export async function fetchLeaderboard(): Promise<LeaderboardRow[]> {
  if (!supabase) return []
  const { data, error } = await supabase.rpc('leaderboard', { max_rows: 25 })
  if (error) throw error
  return (data ?? []).map((r: { username: string; wins: number | string; avg_guesses: number | string }) => ({
    username: r.username,
    wins: Number(r.wins),
    avg_guesses: Number(r.avg_guesses),
  }))
}

export async function fetchMyStats(): Promise<MyStats> {
  if (!supabase) return { played: 0, wins: 0, winRate: 0, avgGuesses: null }
  const { data, error } = await supabase.from('games').select('guesses_used, won')
  if (error) throw error
  const rows = data ?? []
  const won = rows.filter((r) => r.won)
  return {
    played: rows.length,
    wins: won.length,
    winRate: rows.length ? won.length / rows.length : 0,
    avgGuesses: won.length ? won.reduce((s, r) => s + r.guesses_used, 0) / won.length : null,
  }
}
