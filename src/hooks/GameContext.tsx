import { createContext, useCallback, useContext, useState } from 'react'
import type { ReactNode } from 'react'
import { players } from '../data'
import { useAuth } from '../lib/auth'
import { saveGame } from '../lib/games'
import { useGame } from './useGame'
import type { FinishedGame } from './useGame'

type GameValue = ReturnType<typeof useGame> & { note?: string }

const GameContext = createContext<GameValue | null>(null)

/** Holds the current game above the router so switching pages never loses progress. */
export function GameProvider({ children }: { children: ReactNode }) {
  const { enabled, user } = useAuth()
  const [note, setNote] = useState<string | undefined>()

  const onFinish = useCallback(
    async (g: FinishedGame) => {
      if (!enabled) return
      if (!user) return setNote('Sign in with GitHub to save your games and join the leaderboard.')
      setNote('Saving…')
      const ok = await saveGame(g.answer.id, g.guessesUsed, g.won)
      setNote(ok ? 'Game saved.' : 'Could not save this game. Check your connection.')
    },
    [enabled, user],
  )

  const game = useGame(players, onFinish)
  const reset = () => {
    setNote(undefined)
    game.reset()
  }

  return <GameContext.Provider value={{ ...game, reset, note }}>{children}</GameContext.Provider>
}

export function useGameContext(): GameValue {
  const ctx = useContext(GameContext)
  if (!ctx) throw new Error('useGameContext must be used inside GameProvider')
  return ctx
}
