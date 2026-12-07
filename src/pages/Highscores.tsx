import { useEffect, useState } from 'react'
import Button from '../components/Button'
import CountUp from '../components/CountUp'
import { useAuth } from '../lib/auth'
import { fetchLeaderboard, fetchMyStats } from '../lib/games'
import type { LeaderboardRow, MyStats } from '../lib/games'

type Load<T> = { state: 'loading' } | { state: 'error' } | { state: 'ok'; data: T }

function useLoad<T>(fn: () => Promise<T>, enabled: boolean, deps: unknown[]): Load<T> {
  const [res, setRes] = useState<Load<T>>({ state: 'loading' })
  useEffect(() => {
    if (!enabled) return
    let live = true
    setRes({ state: 'loading' })
    fn().then((data) => live && setRes({ state: 'ok', data }), () => live && setRes({ state: 'error' }))
    return () => { live = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, ...deps])
  return res
}

function Stat({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-sm text-ink-2">{label}</dt>
      <dd className="mt-0.5 font-display text-3xl font-black tracking-[-0.02em]">{children}</dd>
    </div>
  )
}

function MyStatsCard() {
  const { enabled, user, loading, signIn } = useAuth()
  const stats = useLoad<MyStats>(fetchMyStats, enabled && !!user, [user?.id])

  return (
    <section aria-labelledby="mine" className="rounded-3xl bg-surface p-6 shadow-card">
      <h2 id="mine" className="text-lg font-semibold">Your stats</h2>
      {!enabled ? (
        <p className="mt-2 text-ink-2">Stats are unavailable because Supabase is not configured.</p>
      ) : loading ? null : !user ? (
        <div className="mt-2">
          <p className="text-ink-2">Sign in to save your games and see your stats here.</p>
          <Button onClick={signIn} className="mt-4">Sign in with GitHub</Button>
        </div>
      ) : stats.state === 'loading' ? (
        <p className="mt-2 text-ink-2">Loading…</p>
      ) : stats.state === 'error' ? (
        <p className="mt-2 text-ink-2">Could not load your stats. Try again later.</p>
      ) : stats.data.played === 0 ? (
        <p className="mt-2 text-ink-2">No finished games yet. Play a round and it will show up here.</p>
      ) : (
        <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-5">
          <Stat label="Played"><CountUp value={stats.data.played} /></Stat>
          <Stat label="Wins"><CountUp value={stats.data.wins} /></Stat>
          <Stat label="Win rate"><CountUp value={stats.data.winRate * 100} suffix="%" /></Stat>
          <Stat label="Avg. guesses">
            {stats.data.avgGuesses === null ? '–' : <CountUp value={stats.data.avgGuesses} decimals={1} />}
          </Stat>
        </dl>
      )}
    </section>
  )
}

function Leaderboard() {
  const { enabled, username } = useAuth()
  const board = useLoad<LeaderboardRow[]>(fetchLeaderboard, enabled, [])

  return (
    <section aria-labelledby="board" className="mt-6">
      <h2 id="board" className="px-1 text-lg font-semibold">Leaderboard</h2>
      {!enabled ? (
        <p className="mt-2 px-1 text-ink-2">The leaderboard is unavailable because Supabase is not configured.</p>
      ) : board.state === 'loading' ? (
        <p className="mt-2 px-1 text-ink-2">Loading…</p>
      ) : board.state === 'error' ? (
        <p className="mt-2 px-1 text-ink-2">Could not load the leaderboard. Try again later.</p>
      ) : board.data.length === 0 ? (
        <p className="mt-2 px-1 text-ink-2">No wins yet. Be the first on the board.</p>
      ) : (
        <div className="mt-3 overflow-hidden rounded-3xl bg-surface shadow-card">
          <table className="w-full text-left">
            <caption className="sr-only">Ranked by wins, then lowest average guesses</caption>
            <thead>
              <tr className="text-xs uppercase tracking-wider text-ink-2">
                <th scope="col" className="w-12 py-3 pl-5 font-semibold">#</th>
                <th scope="col" className="py-3 font-semibold">Player</th>
                <th scope="col" className="py-3 text-right font-semibold">Wins</th>
                <th scope="col" className="py-3 pr-5 text-right font-semibold">Avg</th>
              </tr>
            </thead>
            <tbody>
              {board.data.map((r, i) => (
                <tr key={r.username} className={`border-t border-line ${r.username === username ? 'bg-surface-2' : ''}`}>
                  <td className="tabular py-3 pl-5 text-ink-2">{i + 1}</td>
                  <td className="max-w-0 truncate py-3 font-medium">{r.username}</td>
                  <td className="tabular py-3 text-right">{r.wins}</td>
                  <td className="tabular py-3 pr-5 text-right">{r.avg_guesses.toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default function Highscores() {
  return (
    <div className="pb-12">
      <h1 className="sr-only">Highscores</h1>
      <MyStatsCard />
      <Leaderboard />
    </div>
  )
}
