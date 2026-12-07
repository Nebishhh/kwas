import raw from './players.json'
import type { Player } from '../game'

export const players = raw.players as Player[]
export const season: string = raw.season
