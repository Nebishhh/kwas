import { useCallback, useState } from 'react'
import { compareGuess, MAX_GUESSES, pickMystery } from '../game'
import type { GuessResult, Player } from '../game'

export type Status = 'playing' | 'won' | 'lost'

export interface FinishedGame {
  answer: Player
  guessesUsed: number
  won: boolean
}

export function useGame(players: Player[], onFinish?: (g: FinishedGame) => void) {
  const [answer, setAnswer] = useState(() => pickMystery(players))
  const [guesses, setGuesses] = useState<GuessResult[]>([])
  const [status, setStatus] = useState<Status>('playing')

  const guessedIds = new Set(guesses.map((g) => g.player.id))

  const submit = useCallback(
    (player: Player): boolean => {
      if (status !== 'playing' || guesses.some((g) => g.player.id === player.id)) return false
      const result = compareGuess(player, answer)
      const next = [...guesses, result]
      setGuesses(next)
      const won = result.correct
      if (won || next.length >= MAX_GUESSES) {
        setStatus(won ? 'won' : 'lost')
        onFinish?.({ answer, guessesUsed: next.length, won })
      }
      return true
    },
    [answer, guesses, status, onFinish],
  )

  const reset = useCallback(() => {
    setAnswer(pickMystery(players))
    setGuesses([])
    setStatus('playing')
  }, [players])

  return { answer, guesses, guessedIds, status, submit, reset }
}
