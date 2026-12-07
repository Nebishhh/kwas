import { motion } from 'motion/react'
import type { GuessResult } from '../game'
import { shortClub, shortNation, shortPosition } from '../lib/clubs'
import Arrow from './Arrow'
import Tile from './Tile'

export default function GuessRow({ result, pulse }: { result: GuessResult; pulse: boolean }) {
  const { player: p } = result
  const ageHint =
    result.age === 'match' ? 'match' : result.age === 'higher' ? 'answer is older' : 'answer is younger'
  return (
    <motion.li
      animate={pulse ? { scale: [1, 1.03, 1] } : undefined}
      transition={{ delay: 0.9, duration: 0.6, ease: 'easeInOut' }}
      className="rounded-2xl bg-surface p-3 shadow-card"
    >
      <p className="mb-2 truncate px-1 text-sm font-semibold">{p.name}</p>
      <div className="grid grid-cols-[1.3fr_1.1fr_0.8fr_1fr] gap-1.5">
        <Tile index={0} tone={result.club} field="Club">
          <span className="min-w-0 break-words">{shortClub(p.club)}</span>
        </Tile>
        <Tile index={1} tone={result.nationality} field="Nationality">
          <span className="min-w-0 break-words min-[360px]:text-xs">{shortNation(p.nationality)}</span>
        </Tile>
        <Tile index={2} tone={result.position} field="Position">
          <abbr title={p.sub_position} className="no-underline">{shortPosition(p.sub_position)}</abbr>
        </Tile>
        <Tile index={3} tone={result.age === 'match' ? 'match' : 'none'} field="Age" hintText={ageHint}>
          <span className="tabular text-base">{p.age}</span>
          {result.age !== 'match' && <Arrow dir={result.age === 'higher' ? 'up' : 'down'} />}
        </Tile>
      </div>
    </motion.li>
  )
}
