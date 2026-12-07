You are building "Kwas" in an unattended cloud session. The user is asleep. Do NOT ask questions or wait for approval. Make reasonable decisions, log them, and keep going until everything is done.



CONTEXT

Final project for a Rich Internet Apps class (requirements in docs/Rich\_Internet\_Apps\_Final\_Project.pdf). Finals week: keep it SIMPLE.

App name: Kwas (ኳስ, Amharic for "ball"). A Premier League "guess the player" game.

Stack: Vite + React + TypeScript, Tailwind CSS, Motion (motion.dev), Supabase (GitHub OAuth + Postgres), Vercel. No Express, no Python backend, no serverless functions, no external APIs, no AI calls.



STATE TRACKING (do this first, every run)

\- If PROGRESS.md does not exist, create it with the milestone checklist below.

\- If it exists, read it and continue from the first unchecked item. Check git log to see what's done.

\- After each milestone: tick it in PROGRESS.md, add a short "Decisions" note for any judgment call, then git commit with a clear message and push.



MILESTONES

1\. Data: Python script scripts/build\_players.py reads data/raw/players.csv. First print the real column names and log them in PROGRESS.md. Keep players whose latest season is the most recent in the file and whose current club is in the Premier League. Output src/data/players.json with id, name, club, position (broad group, e.g. Attack/Midfield/Defender/Goalkeeper), sub\_position (e.g. Centre-Forward), nationality, age. Compute age from date of birth using one fixed reference date stored as a constant; show the season label in the UI. Log how many players were kept. If a needed column is missing, use the closest available and log the decision.

2\. Scaffold: Vite React TS + Tailwind + Motion in the repo root. npm install. Confirm npm run build passes.

3\. Game logic: pure functions in src/game/ comparing a guess to the answer. Club and nationality: match / no match. Position: exact sub\_position = match, same broad position = close, else no match. Age: match / higher / lower. Vitest unit tests for every field, including age arrows in both directions.

4\. Game UI (unlimited mode only): random mystery player, autocomplete search (type-to-filter, keyboard navigable), max 8 guesses, one row per guess, win/lose card revealing the answer, "Play again". Already-guessed players can't be guessed again. All game logic client-side. First-visit "How to play" modal.

5\. Supabase: supabase/migrations/001\_init.sql with table games (id, user\_id, player\_id, guesses\_used, won, created\_at), RLS so users can insert and read only their own rows, and a leaderboard view or security-definer function returning GitHub username, wins, and average guesses on won games, ranked by wins then lowest average guesses. Client reads VITE\_SUPABASE\_URL and VITE\_SUPABASE\_ANON\_KEY. Add .env.example. If env vars are missing, the app must still run and be playable, with login shown as unavailable.

6\. Auth + persistence: GitHub sign-in/sign-out via Supabase Auth. Logged-in users' finished games save to games. Guests can play; nothing is saved.

7\. Highscores page: leaderboard plus the logged-in user's own stats (played, wins, win rate, average guesses). Simple routing between Play and Highscores.

8\. Design pass: run the impeccable audit/critique and polish passes on every page and fix what they flag. Log what changed in PROGRESS.md.

9\. Deploy prep: vercel.json for SPA routing if needed. README with setup steps, data attribution (Kaggle davidcariboo/player-scores, sourced from Transfermarkt), and "Known limitations" (answer checked client-side, data is a snapshot).

10\. MORNING.md: exact steps for the user to do by hand: create Supabase project, run the SQL, create the GitHub OAuth app, set redirect URLs for http://localhost:5173 and the Vercel domain, fill .env, deploy to Vercel with env vars, test login end to end.

11\. Final check: npm run build and npm test pass, npm run dev works, no console errors. Fix anything broken. Then create DONE.md summarizing what was built and anything unfinished.



DESIGN

\- Skills: use .claude/skills/impeccable for layout, typography, color and the audit/polish passes (follow its setup steps first). Use .claude/skills/apple-design for motion and interaction feel. If they conflict, keep it simpler.

\- Style: Apple-inspired (Human Interface Guidelines feel), not an Apple copy. No Apple logos, icons, or trademarks.

\- Fonts: system font stack (-apple-system, BlinkMacSystemFont, "Segoe UI", Inter, sans-serif) for everything. Satoshi from Fontshare for the "Kwas" wordmark and large headings only. Noto Sans Ethiopic for the Amharic.

\- Follow system light/dark mode (prefers-color-scheme). Generous whitespace, rounded corners, soft shadows, frosted-glass header (backdrop blur).

\- Hint tiles in Apple-style system colors: green = match, yellow = close, gray = no match. Age tiles show an up/down arrow.

\- Header: "ኳስ" large with "Kwas" next to it, subtitle "Guess the Premier League player", season label small.

\- Mobile-first, single centered column (max width \~640px). Guess grid must fit on a phone; shorten long club names with a short-name map.

\- Every guess row has the same structure. No player photos, no club crests, no extra decoration.

\- Motion: Motion library ("motion/react"), spring-based, short, interruptible. All motion off under prefers-reduced-motion. Only these moments:

&#x20; 1. Guess row: tiles flip in one after another with a short stagger.

&#x20; 2. Invalid or duplicate guess: small horizontal shake on the search box.

&#x20; 3. Autocomplete dropdown: quick spring open/close.

&#x20; 4. Buttons and tiles: subtle press feedback (slight scale down).

&#x20; 5. Win/lose card springs up from the bottom; on win, the answer row gets a soft pulse. No confetti.

&#x20; 6. Highscores: stats count up from 0 on first view.

&#x20; 7. Page switch between Play and Highscores: short crossfade.



RULES

\- Network use only for npm/pip package installs, font loading, and git push.

\- Never commit .env or secrets. Add .env to .gitignore.

\- Do not add yourself or any AI tool as author or co-author in commits (no Co-Authored-By trailers, no "Generated with" lines).

\- Impeccable: never run "impeccable login", never save reports to Impeccable's hosted store, and never run its hooks, pin, or doctor commands. Keep all audit/critique output local in PROGRESS.md.

\- No extra features beyond this list.

\- Only create DONE.md when every milestone is checked and build + tests pass.

