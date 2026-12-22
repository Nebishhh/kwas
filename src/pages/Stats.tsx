import type { ReactNode } from 'react'
import CountUp from '../components/CountUp'
import { loadStats } from '../lib/stats'

function Stat({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-sm text-ink-2">{label}</dt>
      <dd className="mt-0.5 font-display text-3xl font-black tracking-[-0.02em]">{children}</dd>
    </div>
  )
}

export default function Stats() {
  const stats = loadStats()

  return (
    <div className="pb-12">
      <section aria-labelledby="mine" className="rounded-3xl bg-surface p-6 shadow-card">
        <h1 id="mine" className="text-lg font-semibold">Your stats</h1>
        {stats.played === 0 ? (
          <p className="mt-2 text-ink-2">No finished games yet. Play a round and it will show up here.</p>
        ) : (
          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-5">
            <Stat label="Played"><CountUp value={stats.played} /></Stat>
            <Stat label="Wins"><CountUp value={stats.wins} /></Stat>
            <Stat label="Win rate"><CountUp value={stats.winRate * 100} suffix="%" /></Stat>
            <Stat label="Avg. guesses">
              {stats.avgGuesses === null ? '–' : <CountUp value={stats.avgGuesses} decimals={1} />}
            </Stat>
          </dl>
        )}
        <p className="mt-5 text-sm text-ink-2">Saved in this browser only.</p>
      </section>
    </div>
  )
}
