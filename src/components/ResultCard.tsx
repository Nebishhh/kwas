import { motion } from 'motion/react'
import type { Player } from '../game'
import { MAX_GUESSES } from '../game'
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
  return (
    <motion.section
      role="dialog"
      aria-label={won ? 'You won' : 'Game over'}
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="fixed inset-x-0 bottom-0 z-40 mx-auto w-full max-w-[640px] rounded-t-3xl bg-surface px-6 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-sheet"
    >
      <h2 className="font-display text-2xl font-black tracking-[-0.02em]">
        {won ? (guessesUsed === 1 ? 'First try!' : `Solved in ${guessesUsed}`) : 'Out of guesses'}
      </h2>
      <p className="mt-1 text-ink-2">
        {won ? 'You got it.' : `It was`}{' '}
        <span className="font-semibold text-ink">{answer.name}</span>
        {` · ${shortClub(answer.club)} · ${answer.nationality} · ${answer.sub_position}, ${answer.age}`}
        {!won && ` (${MAX_GUESSES} guesses used)`}
      </p>
      {note && <p className="mt-2 text-sm text-ink-2">{note}</p>}
      <Button onClick={onAgain} className="mt-5 w-full">Play again</Button>
    </motion.section>
  )
}
