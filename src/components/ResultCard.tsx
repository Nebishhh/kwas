import { motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import type { Player } from '../game'
import { shortClub } from '../lib/clubs'
import Button from './Button'

export default function ResultCard({
  won, answer, guessesUsed, onAgain, note,
}: {
  won: boolean
  answer: Player
  guessesUsed: number
  onAgain: () => void
  note?: string
}) {
  const again = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const t = setTimeout(() => again.current?.focus({ preventScroll: true }), 900)
    return () => clearTimeout(t)
  }, [])
  return (
    <motion.section
      role="region"
      aria-label={won ? 'You won' : 'Game over'}
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', stiffness: 300, damping: 30, delay: 0.9 }}
      className="fixed inset-x-0 bottom-0 z-40 mx-auto w-full max-w-[640px] rounded-t-3xl bg-surface px-6 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-sheet"
    >
      <h2 className="font-display text-2xl font-black tracking-[-0.02em]">
        {won ? (guessesUsed === 1 ? 'First try!' : `Solved in ${guessesUsed}`) : 'Out of guesses'}
      </h2>
      <p className="mt-3 text-sm text-ink-2">{won ? 'The player was' : 'The answer was'}</p>
      <p className="text-xl font-semibold">{answer.name}</p>
      <p className="mt-0.5 text-ink-2">
        {shortClub(answer.club)} · {answer.nationality} · {answer.sub_position} · {answer.age}
      </p>
      {note && <p className="mt-2 text-sm text-ink-2">{note}</p>}
      <Button ref={again} onClick={onAgain} className="mt-5 w-full">Play again</Button>
    </motion.section>
  )
}
