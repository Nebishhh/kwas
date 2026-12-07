import { AnimatePresence } from 'motion/react'
import { MAX_GUESSES } from '../game'
import { players } from '../data'
import { useGame } from '../hooks/useGame'
import type { FinishedGame } from '../hooks/useGame'
import GuessRow from '../components/GuessRow'
import ResultCard from '../components/ResultCard'
import SearchBox from '../components/SearchBox'

export default function Play({ onFinish, note }: { onFinish?: (g: FinishedGame) => void; note?: string }) {
  const { answer, guesses, guessedIds, status, submit, reset } = useGame(players, onFinish)
  const done = status !== 'playing'

  return (
    <div className="pb-48">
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
        <div role="table" aria-label="Your guesses" className="mt-2">
          <div role="row" className="mb-2 grid grid-cols-4 gap-1.5 px-3 text-center text-[0.6875rem] font-semibold uppercase tracking-wider text-ink-2">
            <span role="columnheader">Club</span>
            <span role="columnheader">Nation</span>
            <span role="columnheader">Pos</span>
            <span role="columnheader">Age</span>
          </div>
          <div className="flex flex-col gap-3">
            {[...guesses].reverse().map((g, i) => (
              <GuessRow key={g.player.id} result={g} pulse={status === 'won' && i === 0} />
            ))}
          </div>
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
