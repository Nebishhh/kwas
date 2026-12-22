import { describe, expect, it } from 'vitest'
import { addGame, parseTotals, toStats } from './stats'

const empty = { played: 0, wins: 0, winGuesses: 0 }

describe('stats', () => {
  it('counts wins and losses, averaging guesses over wins only', () => {
    let t = addGame(empty, 3, true)
    t = addGame(t, 6, true)
    t = addGame(t, 8, false)
    const s = toStats(t)
    expect(s).toMatchObject({ played: 3, wins: 2, avgGuesses: 4.5 })
    expect(s.winRate).toBeCloseTo(2 / 3)
  })

  it('has no average before the first win', () => {
    expect(toStats(empty)).toEqual({ played: 0, wins: 0, winRate: 0, avgGuesses: null })
    expect(toStats(addGame(empty, 8, false)).avgGuesses).toBeNull()
  })

  it('survives a round trip through storage', () => {
    const t = addGame(empty, 4, true)
    expect(parseTotals(JSON.stringify(t))).toEqual(t)
  })

  it.each([null, '', 'not json', 'null', '[]', '{"played":1}', '{"played":1,"wins":2,"winGuesses":3}'])(
    'treats %s as no games', (raw) => expect(parseTotals(raw)).toEqual(empty),
  )
})
