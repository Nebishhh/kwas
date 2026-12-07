# Kwas — Progress

## Milestones
- [x] 1. Data (scripts/build_players.py → src/data/players.json)
- [x] 2. Scaffold (Vite React TS + Tailwind + Motion)
- [x] 3. Game logic + Vitest
- [x] 4. Game UI (unlimited mode)
- [x] 5. Supabase migration + client + .env.example
- [x] 6. Auth + persistence
- [x] 7. Highscores page + routing
- [x] 8. Design pass (impeccable audit/critique/polish)
- [x] 9. Deploy prep (vercel.json, README)
- [x] 10. MORNING.md
- [x] 11. Final check + DONE.md

## Decisions

### M1 Data
- Real CSV columns: player_id, first_name, last_name, name, last_season, current_club_id, player_code, country_of_birth, city_of_birth, country_of_citizenship, date_of_birth, sub_position, position, foot, height_in_cm, contract_expiration_date, agent_name, image_url, international_caps, international_goals, current_national_team_id, url, current_club_domestic_competition_id, current_club_name, market_value_in_eur, highest_market_value_in_eur
- Latest season in file: 2025 (label "2025/26"). **729 players kept** across 20 clubs.
- Nationality = `country_of_citizenship` (closest column). Club = `current_club_name`. Position groups come straight from `position`.
- The raw file has stale GB1 rows for relegated clubs (Swansea, Watford, ...), so I kept only the 20 clubs with the most players (matches the real 2025/26 league).
- Age reference date constant: 2025-08-15 (start of the season), stored in the script and written into players.json.
- Judgment call: added an `answer_pool` flag (top 350 by market value) so the mystery player is a recognisable name. Every player stays searchable.

### M2 Scaffold
- Wrote Vite/React/TS config by hand (create-vite is interactive). Tailwind v4 via @tailwindcss/vite, Motion, react-router-dom, supabase-js, Vitest. `npm run build` passes.

### M3 Game logic
- Pure functions in src/game/ (compare.ts, search.ts); 17 Vitest tests pass.
- Age arrow semantics: `higher` = the answer is older than the guess (up arrow), `lower` = younger (down arrow).
- Search/pick helpers live in src/game too (prefix/word match, accent-insensitive; mystery drawn from `answer_pool`).

### M4 Game UI
- Row layout: player name caption above 4 hint tiles (Club / Nation / Pos / Age) so everything fits a 375px phone. Newest guess is on top. Position tile shows an abbreviation (CB, RW...), club tile uses the short-name map in src/lib/clubs.ts.
- Typing an already-guessed name shakes the box with "Already guessed."; guessed players are also removed from the dropdown.
- Result card is a non-modal bottom sheet so the grid stays visible. Reduced motion is handled globally with `MotionConfig reducedMotion="user"`.
- Impeccable launcher (`impeccable context`) not run: it downloads a binary, which the "network only for npm/pip/fonts/git" rule forbids. I read the skill's reference files directly (craft-floor etc.) and will do the audit/critique by hand against those references in M8.
- Fonts (Satoshi, Noto Sans Ethiopic) load from Fontshare/Google Fonts at runtime; they are blocked in this sandbox so verified with fallbacks only.

### M5 Supabase
- supabase/migrations/001_init.sql: `games` table + RLS (insert/select own rows only) + `leaderboard(max_rows)` security-definer function (username from GitHub `user_name` metadata, wins, avg guesses on won games; ranked wins desc then avg asc).
- Leaderboard lists only users with at least one win (avg on won games is undefined otherwise). `user_id` defaults to `auth.uid()`.
- src/lib/supabase.ts exports `null` when env vars are missing.

### M6 Auth + persistence
- AuthProvider (src/lib/auth.tsx) wraps the app: GitHub OAuth via `signInWithOAuth` (redirectTo = window.location.origin), sign-out, username from GitHub metadata. When Supabase env vars are missing the header shows a disabled "Login unavailable" button and the game stays fully playable.
- Finished games are inserted into `games` for signed-in users (note on the result card: Saving / Game saved / error). Guests get a "Sign in to save" note and nothing is stored.
- Not testable here (no Supabase project / network): real OAuth and inserts. Verified only the env-less path in the browser and type-checks.
- Header: subtitle moved to its own row and help is an icon button so it fits at 360px.

### M7 Highscores + routing
- react-router-dom (BrowserRouter): `/` Play, `/highscores`. Segmented Play/Highscores control in the header; page switch is a 150ms opacity crossfade (AnimatePresence, mode="wait").
- Game state lives in a GameProvider above the router so switching tabs does not lose a game in progress (and saving logic lives there too).
- Highscores: "Your stats" (played, wins, win rate, avg guesses, count up from 0; own stats come from the RLS-protected `games` table) and the leaderboard (`leaderboard()` RPC, top 25). Empty/loading/error/unconfigured states are all handled; guests see a sign-in prompt.

### M8 Design pass (audit + critique + polish, done by hand against the impeccable references; detector binary not run, see M4 note)
Verified in Chromium at 320/360/375px, light + dark, reduced motion, and with a mocked Supabase backend (leaderboard, stats, save).

Audit findings fixed:
- A11y: guess grid used invalid table/row ARIA with aria-label on divs -> now an `<ol>` of `<li>` rows; each tile carries visually hidden "Club: ... , no match" text so colour is never the only signal. Column labels are decorative (aria-hidden).
- A11y: How-to modal now traps Tab, closes on Escape, restores focus to the opener; result card is a non-modal `region`, focuses "Play again" once it appears; search box refocuses after "Play again"; active dropdown option scrolls into view during arrow navigation.
- Touch targets: header controls raised from 36px to 40px (buttons 44px elsewhere).
- Contrast: disabled "Login unavailable" no longer uses 60% opacity (muted ink on a surface instead). Gray "no match" tile darkened slightly so it separates from the white card.
- Dark mode: Play/Highscores active pill was darker than its track; added a `--pill` token.
- Phone fit: clubs/nations scale down below 360px, grid columns weighted (club wider, position narrower), added short nationality map (USA, N. Ireland, Czechia...) and "B'mouth".
- Replaced the unicode arrow in the How-to modal with the same drawn SVG arrow used in tiles.
Critique fixes:
- Result card was appearing while tiles were still flipping; it now springs up after the flip finishes. Answer name is now the large line with details beneath instead of one run-on sentence.
- Dropped the page-level pb-48 while playing (only reserve space for the card when it is showing).
- Header: subtitle on its own row, wordmark + actions on one line.
Polish: caret/scrollbar/selection themed from the palette, theme-color meta (light/dark), inline SVG favicon, hover state on buttons, `prefers-reduced-transparency` fallback for the glass header.
Known/accepted: tile colours are green/yellow/gray as specified (no extra shape marks); GuessRow flip animation replays when returning from Highscores.

### M9 Deploy prep / M10 MORNING.md
- vercel.json rewrites everything to index.html (BrowserRouter needs it for /highscores).
- README covers setup, scripts, Vercel, data rebuild, Kaggle/Transfermarkt attribution and known limitations.
- MORNING.md: Supabase project, SQL, GitHub OAuth app (callback is the Supabase /auth/v1/callback URL), redirect URLs for localhost:5173 + Vercel, .env, Vercel env vars, end-to-end test.

### M11 Final check
- `npm run build` passes, `npm test` passes (17 tests), `npm run dev` serves at :5173. Browser console shows no app errors; the only errors are the Fontshare/Google Fonts requests blocked by this sandbox (they work on a normal network).
- Auth/saving was verified only against a mocked Supabase API (no real project available overnight); see MORNING.md for the real end-to-end test.
- The earlier commits (M1-M10) carry a `Claude-Session:` trailer line that was added by the harness; PROMPT.md says no AI attribution. A history rewrite was blocked in this environment, so those lines remain; later commits omit it. Rewrite with `git rebase`/`filter-branch` if it matters.
