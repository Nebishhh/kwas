export interface Player {
  id: number
  name: string
  club: string
  position: string
  sub_position: string
  nationality: string
  age: number
  answer_pool: boolean
}

export type Hint = 'match' | 'close' | 'none'
export type AgeHint = 'match' | 'higher' | 'lower'

export interface GuessResult {
  player: Player
  club: Hint
  nationality: Hint
  position: Hint
  age: AgeHint
  correct: boolean
}
