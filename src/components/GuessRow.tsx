import { motion } from 'motion/react'
import type { GuessResult } from '../game'
import { shortClub, shortPosition } from '../lib/clubs'
import Tile, { HINT_LABEL } from './Tile'

function Arrow({ dir }: { dir: 'up' | 'down' }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"
      className={dir === 'down' ? 'rotate-180' : ''}>
      <path d="M7 12V2M7 2L3 6M7 2l4 4" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function GuessRow({ result, pulse }: { result: GuessResult; pulse: boolean }) {
  const { player: p } = result
  const ageTone = result.age === 'match' ? 'match' : 'none'
  const ageText =
    result.age === 'match' ? 'correct age' : result.age === 'higher' ? 'older than this' : 'younger than this'
  return (
    <motion.div
      role="row"
      animate={pulse ? { scale: [1, 1.03, 1] } : undefined}
      transition={{ delay: 0.9, duration: 0.6, ease: 'easeInOut' }}
      className="rounded-2xl bg-surface p-3 shadow-card"
    >
      <p className="mb-2 truncate px-1 text-sm font-semibold">{p.name}</p>
      <div className="grid grid-cols-4 gap-1.5">
        <Tile index={0} tone={result.club} label={`Club ${p.club}, ${HINT_LABEL[result.club]}`}>
          <span className="break-words">{shortClub(p.club)}</span>
        </Tile>
        <Tile index={1} tone={result.nationality}
          label={`Nationality ${p.nationality}, ${HINT_LABEL[result.nationality]}`}>
          <span className="min-w-0 break-words hyphens-auto text-[0.75rem]" lang="en">{p.nationality}</span>
        </Tile>
        <Tile index={2} tone={result.position}
          label={`Position ${p.sub_position}, ${HINT_LABEL[result.position]}`}>
          {shortPosition(p.sub_position)}
        </Tile>
        <Tile index={3} tone={ageTone} label={`Age ${p.age}, ${ageText}`}>
          <span className="tabular text-base">{p.age}</span>
          {result.age !== 'match' && <Arrow dir={result.age === 'higher' ? 'up' : 'down'} />}
        </Tile>
      </div>
    </motion.div>
  )
}
