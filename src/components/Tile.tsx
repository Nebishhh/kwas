import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import type { Hint } from '../game'

const TONE: Record<Hint, string> = {
  match: 'bg-match text-match-ink',
  close: 'bg-close text-close-ink',
  none: 'bg-none text-none-ink',
}

export const HINT_LABEL: Record<Hint, string> = { match: 'match', close: 'close', none: 'no match' }

/** One hint tile. `field` and `hint` are read by screen readers; colour is not the only signal. */
export default function Tile({
  tone, index, field, hintText, children,
}: {
  tone: Hint
  index: number
  field: string
  hintText?: string
  children: ReactNode
}) {
  return (
    <motion.div
      initial={{ rotateX: -90, opacity: 0 }}
      animate={{ rotateX: 0, opacity: 1 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 320, damping: 28, delay: index * 0.12 }}
      style={{ transformPerspective: 600 }}
      className={`flex h-14 min-w-0 items-center justify-center gap-1 rounded-xl px-0.5 text-center text-[0.6875rem] min-[360px]:px-1 min-[360px]:text-[0.8125rem] font-semibold leading-tight ${TONE[tone]}`}
    >
      <span className="sr-only">{field}: </span>
      {children}
      <span className="sr-only">, {hintText ?? HINT_LABEL[tone]}</span>
    </motion.div>
  )
}
