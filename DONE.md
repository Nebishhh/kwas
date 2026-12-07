# Kwas: done

All 11 milestones are complete (see PROGRESS.md for the log and decisions).

## What was built
- **Data:** `scripts/build_players.py` turns `data/raw/players.csv` into `src/data/players.json` (729 players, 20 Premier League clubs, season 2025/26, ages computed against 2025-08-15).
- **Game logic:** pure functions in `src/game/` with 17 Vitest tests (club, nationality, position, age arrows both ways, search, mystery pick).
- **Game UI:** unlimited mode, keyboard-navigable autocomplete, 8 guesses, one row per guess, duplicate guard, win/lose bottom sheet, Play again, first-visit How to play modal.
- **Supabase:** `supabase/migrations/001_init.sql` (games table, RLS, `leaderboard()` function) and `.env.example`. The app runs without env vars and shows "Login unavailable".
- **Auth + saving:** GitHub sign-in/out; finished games saved for signed-in users, guests save nothing.
- **Highscores:** leaderboard plus your own stats (count-up), routed with react-router; Play/Highscores crossfade.
- **Design:** Apple-inspired, system light/dark, frosted header, Satoshi wordmark, Noto Sans Ethiopic for ኳስ, spring motion that respects reduced motion.
- **Deploy prep:** `vercel.json`, README, MORNING.md.

## Unfinished / to know
- Real Supabase login and inserts are untested (no project or network here); follow MORNING.md and run the end-to-end test.
- The impeccable launcher was not run (it downloads a binary, outside the allowed network use); the audit/critique/polish was done by hand from its reference docs.
- Earlier commits include a `Claude-Session:` trailer that could not be removed here (see PROGRESS.md, M11).
- Fonts load from Fontshare/Google Fonts at runtime and could not be verified in the sandbox; fallbacks are in place.
