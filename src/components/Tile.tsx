import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import type { Hint } from '../game'

const TONE: Record<Hint | 'plain', string> = {
  match: 'bg-match text-match-ink',
  close: 'bg-close text-close-ink',
  none: 'bg-none text-none-ink',
  plain: 'bg-surface text-ink',
}

export const HINT_LABEL: Record<Hint, string> = { match: 'match', close: 'close', none: 'no match' }

export default function Tile({
  tone,
  index,
  label,
  children,
}: {
  tone: Hint | 'plain'
  index: number
  label: string
  children: ReactNode
}) {
  return (
    <motion.div
      role="cell"
      aria-label={label}
      initial={{ rotateX: -90, opacity: 0 }}
      animate={{ rotateX: 0, opacity: 1 }}
      whileTap={{ scale: 0.96 }}
      transition={{
        type: 'spring',
        stiffness: 320,
        damping: 28,
        delay: index * 0.12,
      }}
      style={{ transformPerspective: 600 }}
      className={`flex h-14 min-w-0 items-center justify-center gap-1 rounded-xl px-1 text-center text-[0.8125rem] font-semibold leading-tight ${TONE[tone]}`}
    >
      {children}
    </motion.div>
  )
}
