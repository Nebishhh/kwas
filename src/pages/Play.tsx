import { AnimatePresence } from 'motion/react'
import { MAX_GUESSES } from '../game'
import { players } from '../data'
import { useGameContext } from '../hooks/GameContext'
import GuessRow from '../components/GuessRow'
import ResultCard from '../components/ResultCard'
import SearchBox from '../components/SearchBox'

export default function Play() {
  const { answer, guesses, guessedIds, status, submit, reset, note } = useGameContext()
  const done = status !== 'playing'

  return (
    <div className={done ? 'pb-64' : 'pb-12'}>
      <div className="mb-4 flex items-baseline justify-between px-1">
        <h1 className="text-lg font-semibold">
          {done ? (status === 'won' ? 'Solved' : 'Game over') : 'Who is it?'}
        </h1>
        <span className="tabular text-sm text-ink-2">
          {guesses.length} of {MAX_GUESSES} guesses
        </span>
      </div>

      <SearchBox players={players} guessedIds={guessedIds} disabled={done} onGuess={submit} />

      {guesses.length > 0 && (
        <div className="mt-2">
          <div aria-hidden="true" className="mb-2 grid grid-cols-[1.3fr_1.1fr_0.8fr_1fr] gap-1.5 px-3 text-center text-[0.6875rem] font-semibold uppercase tracking-wider text-ink-2">
            <span>Club</span>
            <span>Nation</span>
            <span>Pos</span>
            <span>Age</span>
          </div>
          <ol aria-label="Your guesses, newest first" className="flex flex-col gap-3">
            {[...guesses].reverse().map((g, i) => (
              <GuessRow key={g.player.id} result={g} pulse={status === 'won' && i === 0} />
            ))}
          </ol>
        </div>
      )}

      <AnimatePresence>
        {done && (
          <ResultCard
            key="result"
            won={status === 'won'}
            answer={answer}
            guessesUsed={guesses.length}
            onAgain={reset}
            note={note}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
