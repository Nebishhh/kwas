import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import Arrow from './Arrow'
import Button from './Button'

const Swatch = ({ cls, children }: { cls: string; children: ReactNode }) => (
  <span className={`inline-flex h-9 w-16 shrink-0 items-center justify-center gap-1 rounded-lg text-xs font-semibold ${cls}`}>
    {children}
  </span>
)

export default function HowToPlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const btn = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    const opener = document.activeElement as HTMLElement | null
    btn.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      // The dialog has a single control, so Tab stays on it.
      if (e.key === 'Tab') {
        e.preventDefault()
        btn.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      opener?.focus?.()
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[var(--scrim)] p-4 sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="how-title"
            initial={{ y: 40, scale: 0.97 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 40, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 34 }}
            className="w-full max-w-md rounded-3xl bg-surface p-6 shadow-card"
          >
            <h2 id="how-title" className="font-display text-2xl font-black tracking-[-0.02em]">
              How to play
            </h2>
            <p className="mt-2 text-ink-2">
              Find the mystery Premier League player in 8 guesses. Each guess shows how close
              you are.
            </p>
            <ul className="mt-4 space-y-3">
              <li className="flex items-center gap-3">
                <Swatch cls="bg-match text-match-ink">Match</Swatch>
                <span>Same club, nationality or position.</span>
              </li>
              <li className="flex items-center gap-3">
                <Swatch cls="bg-close text-close-ink">Close</Swatch>
                <span>Same position group, such as defender.</span>
              </li>
              <li className="flex items-center gap-3">
                <Swatch cls="bg-none text-none-ink">No</Swatch>
                <span>Not a match.</span>
              </li>
              <li className="flex items-center gap-3">
                <Swatch cls="bg-none text-none-ink">27<Arrow dir="up" size={12} /></Swatch>
                <span>The arrow points toward the right age: up means older, down means younger.</span>
              </li>
            </ul>
            <Button ref={btn} onClick={onClose} className="mt-6 w-full">Start playing</Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
