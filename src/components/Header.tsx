import type { ReactNode } from 'react'
import { season } from '../data'

export default function Header({ nav, actions }: { nav?: ReactNode; actions?: ReactNode }) {
  return (
    <header className="glass sticky top-0 z-30 border-b border-line">
      <div className="mx-auto w-full max-w-[640px] px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-baseline gap-2">
              <span lang="am" className="font-amharic text-[2.5rem] font-extrabold leading-none">
                ኳስ
              </span>
              <span className="font-display text-2xl font-black leading-none tracking-[-0.02em]">
                Kwas
              </span>
            </div>
            <p className="mt-1 text-sm leading-snug text-ink-2">
              Guess the Premier League player
              <span className="text-[0.6875rem] tracking-wide"> · {season}</span>
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">{actions}</div>
        </div>
        {nav && <div className="mt-3">{nav}</div>}
      </div>
    </header>
  )
}
