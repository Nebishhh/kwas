# Kwas (ኳስ)

A Premier League "guess the player" game. *Kwas* is Amharic for "ball".

A mystery player is picked at random. You have 8 guesses; every guess shows tiles for **club**, **nationality**, **position** and **age**:

- Green: match
- Yellow: close (same position group, such as defender)
- Gray: no match
- Age tile: an arrow points toward the right age (up = older, down = younger)

Sign in with GitHub to save finished games, see your own stats and appear on the leaderboard. Guests can play, but nothing is saved.

**Stack:** Vite, React, TypeScript, Tailwind CSS v4, Motion, Supabase (GitHub OAuth + Postgres), Vercel.

## Setup

```bash
npm install
cp .env.example .env     # then fill in the two Supabase values (optional, see below)
npm run dev              # http://localhost:5173
```

Other scripts:

```bash
npm test                 # Vitest unit tests for the game logic
npm run build            # type-check + production build into dist/
```

Without a `.env` the game is still fully playable; login and highscores show as unavailable.

### Supabase (login + leaderboard)

1. Create a Supabase project and run `supabase/migrations/001_init.sql` in the SQL editor.
2. Enable the GitHub provider under Authentication and add your site URLs as redirect URLs.
3. Put the project URL and anon key in `.env` (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`).

Create a Supabase project, run `supabase/migrations/001_init.sql` in its SQL Editor, enable the GitHub provider, then copy `.env.example` to `.env` and fill in the URL and key.

### Deploying to Vercel

Import the repo in Vercel (Vite preset), add the same two environment variables, and deploy. `vercel.json` rewrites all routes to `index.html` so `/highscores` works on refresh.

### Rebuilding the player data

`src/data/players.json` is committed. To regenerate it, download `players.csv` from the Kaggle dataset davidcariboo/player-scores into `data/raw/`, then run:

```bash
python3 scripts/build_players.py
```

It keeps players whose latest season is the newest in the file and whose club is one of the 20 Premier League clubs, and computes ages against a fixed reference date (2025-08-15). The season label ("2025/26") is shown in the UI.

## Data attribution

Player data comes from the Kaggle dataset [davidcariboo/player-scores](https://www.kaggle.com/datasets/davidcariboo/player-scores), which is sourced from [Transfermarkt](https://www.transfermarkt.com). Used here for a class project; all rights belong to the original owners.

## Known limitations

- **The answer is checked client-side.** The mystery player lives in the browser, so someone with dev tools can find it. Saved results are self-reported by the client, so the leaderboard can be gamed. Fine for a class project; a real version would validate guesses on a server.
- **The data is a snapshot.** Transfers, new signings and ages after the snapshot are not reflected. Ages are computed against a fixed date, not today's.
- Mystery players are drawn from the 350 most valuable players in the snapshot; every squad player can still be guessed.
- Colour is the main hint signal (screen readers get text for each tile); there are no extra shape marks for colour-blind players beyond the age arrows.
- Player names and nationalities are Transfermarkt's, so some use their spellings (for example "Cote d'Ivoire").
