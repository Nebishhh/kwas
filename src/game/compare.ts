import type { AgeHint, GuessResult, Hint, Player } from './types'

export function compareClub(guess: Player, answer: Player): Hint {
  return guess.club === answer.club ? 'match' : 'none'
}

export function compareNationality(guess: Player, answer: Player): Hint {
  return guess.nationality === answer.nationality ? 'match' : 'none'
}

/** Exact sub-position = match, same broad group = close, otherwise none. */
export function comparePosition(guess: Player, answer: Player): Hint {
  if (guess.sub_position === answer.sub_position) return 'match'
  if (guess.position === answer.position) return 'close'
  return 'none'
}

/** 'higher' means the answer is older than the guess (arrow up). */
export function compareAge(guess: Player, answer: Player): AgeHint {
  if (guess.age === answer.age) return 'match'
  return answer.age > guess.age ? 'higher' : 'lower'
}

export function compareGuess(guess: Player, answer: Player): GuessResult {
  return {
    player: guess,
    club: compareClub(guess, answer),
    nationality: compareNationality(guess, answer),
    position: comparePosition(guess, answer),
    age: compareAge(guess, answer),
    correct: guess.id === answer.id,
  }
}
