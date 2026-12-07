import { describe, expect, it } from 'vitest'
import {
  compareAge, compareClub, compareGuess, compareNationality, comparePosition,
  normalize, pickMystery, searchPlayers,
} from './index'
import type { Player } from './types'

const mk = (o: Partial<Player> = {}): Player => ({
  id: 1, name: 'Test Player', club: 'Arsenal FC', position: 'Attack',
  sub_position: 'Centre-Forward', nationality: 'England', age: 25, answer_pool: true, ...o,
})

describe('club', () => {
  it('matches same club', () => expect(compareClub(mk(), mk({ id: 2 }))).toBe('match'))
  it('no match for different club', () =>
    expect(compareClub(mk(), mk({ club: 'Chelsea FC' }))).toBe('none'))
})

describe('nationality', () => {
  it('matches same nationality', () => expect(compareNationality(mk(), mk())).toBe('match'))
  it('no match for different nationality', () =>
    expect(compareNationality(mk(), mk({ nationality: 'France' }))).toBe('none'))
})

describe('position', () => {
  it('exact sub_position is a match', () => expect(comparePosition(mk(), mk())).toBe('match'))
  it('same broad group is close', () =>
    expect(comparePosition(mk(), mk({ sub_position: 'Left Winger' }))).toBe('close'))
  it('different group is none', () =>
    expect(comparePosition(mk(), mk({ position: 'Defender', sub_position: 'Centre-Back' }))).toBe('none'))
})

describe('age', () => {
  it('equal ages match', () => expect(compareAge(mk(), mk())).toBe('match'))
  it('answer older than guess -> higher (up arrow)', () =>
    expect(compareAge(mk({ age: 20 }), mk({ age: 30 }))).toBe('higher'))
  it('answer younger than guess -> lower (down arrow)', () =>
    expect(compareAge(mk({ age: 30 }), mk({ age: 20 }))).toBe('lower'))
})

describe('compareGuess', () => {
  it('marks correct only for the same player id', () => {
    expect(compareGuess(mk(), mk()).correct).toBe(true)
    expect(compareGuess(mk({ id: 2 }), mk()).correct).toBe(false)
  })
  it('combines every field', () => {
    const r = compareGuess(
      mk({ id: 2, club: 'Chelsea FC', nationality: 'France', sub_position: 'Right Winger', age: 22 }),
      mk(),
    )
    expect(r).toMatchObject({ club: 'none', nationality: 'none', position: 'close', age: 'higher' })
  })
})

describe('search', () => {
  const list = [
    mk({ id: 1, name: 'Bukayo Saka' }), mk({ id: 2, name: 'Martin Ødegaard' }),
    mk({ id: 3, name: 'Declan Rice' }), mk({ id: 4, name: 'Saka Junior' }),
  ]
  it('normalizes accents', () => expect(normalize(' Ødegaard ')).toBe('ødegaard'))
  it('filters by name prefix or any word', () => {
    expect(searchPlayers(list, 'saka').map((p) => p.id)).toEqual([1, 4])
  })
  it('excludes already guessed', () => {
    expect(searchPlayers(list, 'saka', new Set([1])).map((p) => p.id)).toEqual([4])
  })
  it('empty query returns nothing', () => expect(searchPlayers(list, '  ')).toEqual([]))
  it('pickMystery only uses the answer pool', () => {
    const l = [mk({ id: 1, answer_pool: false }), mk({ id: 2, answer_pool: true })]
    expect(pickMystery(l, () => 0).id).toBe(2)
  })
})
