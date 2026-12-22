import { createContext, useCallback, useContext, useState } from 'react'
import type { ReactNode } from 'react'
import { players } from '../data'
import { saveGame } from '../lib/stats'
import { useGame } from './useGame'
import type { FinishedGame } from './useGame'

type GameValue = ReturnType<typeof useGame> & { note?: string }

const GameContext = createContext<GameValue | null>(null)

/** Holds the current game above the router so switching pages never loses progress. */
export function GameProvider({ children }: { children: ReactNode }) {
  const [note, setNote] = useState<string | undefined>()

  const onFinish = useCallback((g: FinishedGame) => {
    const ok = saveGame(g.guessesUsed, g.won)
    setNote(ok ? undefined : 'Could not save this game. Browser storage is unavailable.')
  }, [])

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
