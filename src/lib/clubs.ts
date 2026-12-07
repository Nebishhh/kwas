/** Short club names so tiles fit on a phone. */
export const CLUB_SHORT: Record<string, string> = {
  'AFC Bournemouth': 'Bournemouth',
  'Arsenal FC': 'Arsenal',
  'Aston Villa': 'Aston Villa',
  'Brentford FC': 'Brentford',
  'Brighton & Hove Albion': 'Brighton',
  'Burnley FC': 'Burnley',
  'Chelsea FC': 'Chelsea',
  'Crystal Palace': 'Palace',
  'Everton FC': 'Everton',
  'Fulham FC': 'Fulham',
  'Leeds United': 'Leeds',
  'Liverpool FC': 'Liverpool',
  'Manchester City': 'Man City',
  'Manchester United': 'Man Utd',
  'Newcastle United': 'Newcastle',
  'Nottingham Forest': 'Forest',
  'Sunderland AFC': 'Sunderland',
  'Tottenham Hotspur': 'Spurs',
  'West Ham United': 'West Ham',
  'Wolverhampton Wanderers': 'Wolves',
}

export const shortClub = (club: string) => CLUB_SHORT[club] ?? club

export const POSITION_SHORT: Record<string, string> = {
  Goalkeeper: 'GK',
  'Centre-Back': 'CB',
  'Right-Back': 'RB',
  'Left-Back': 'LB',
  'Defensive Midfield': 'DM',
  'Central Midfield': 'CM',
  'Attacking Midfield': 'AM',
  'Left Midfield': 'LM',
  'Right Midfield': 'RM',
  'Left Winger': 'LW',
  'Right Winger': 'RW',
  'Second Striker': 'SS',
  'Centre-Forward': 'CF',
}

export const shortPosition = (sub: string) => POSITION_SHORT[sub] ?? sub
