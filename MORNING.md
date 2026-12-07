# Morning checklist: getting Kwas live

The app already works without any of this (guest play only). These steps turn on login, saved games and the leaderboard. Do them in order.

## 1. Create a Supabase project
1. Go to https://supabase.com/dashboard and click **New project**.
2. Pick a name and database password, choose the region closest to you, and wait for it to finish provisioning.
3. Open **Project Settings → API** and keep that tab handy. You need the **Project URL** and the **anon public** key.

## 2. Run the SQL
1. In the Supabase dashboard open **SQL Editor → New query**.
2. Paste the entire contents of `supabase/migrations/001_init.sql` and click **Run**.
3. Check **Table Editor**: a `games` table should exist with RLS enabled. Under **Database → Functions** you should see `leaderboard`.

## 3. Create the GitHub OAuth app
1. On GitHub go to **Settings → Developer settings → OAuth Apps → New OAuth App**.
2. Application name: `Kwas`. Homepage URL: your Vercel URL (or `http://localhost:5173` for now).
3. **Authorization callback URL:** `https://YOUR-PROJECT-REF.supabase.co/auth/v1/callback` (the project ref is in your Supabase Project URL).
4. Click **Register application**, then **Generate a new client secret**. Copy the Client ID and the secret.
5. In Supabase go to **Authentication → Providers → GitHub**, toggle it on, paste the Client ID and secret, and save.

## 3b. Set the redirect URLs
In Supabase go to **Authentication → URL Configuration**:
- **Site URL:** your Vercel domain (for example `https://kwas.vercel.app`). You can change it after the first deploy.
- **Redirect URLs:** add both
  - `http://localhost:5173`
  - `https://YOUR-VERCEL-DOMAIN` (and `https://YOUR-VERCEL-DOMAIN/**` if Supabase asks for a wildcard)

## 4. Fill in `.env`
```bash
cp .env.example .env
```
Edit `.env`:
```
VITE_SUPABASE_URL=https://YOUR-PROJECT-REF.supabase.co
VITE_SUPABASE_ANON_KEY=<anon public key from Project Settings → API>
```
Never commit `.env` (it is already in `.gitignore`).

## 5. Run it locally
```bash
npm install
npm run dev
```
Open http://localhost:5173. The header should now say **Sign in** instead of "Login unavailable".

## 6. Deploy to Vercel
1. Go to https://vercel.com/new and import this GitHub repository (framework preset: **Vite**).
2. Before deploying, open **Environment Variables** and add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` with the same values as `.env`.
3. Deploy. Copy the production URL.
4. Go back to step 3b and make sure that URL is the Supabase Site URL and is in the Redirect URLs. Update the GitHub OAuth app's Homepage URL too.

## 7. Test login end to end
1. On the deployed site click **Sign in** and authorize with GitHub. You should land back on the game with **Sign out** in the header.
2. Play a game to the end. The result card should say **Game saved.**
3. Open **Highscores**: your stats should show and, after at least one win, you appear on the leaderboard.
4. In Supabase **Table Editor → games** you should see the row with your `user_id`.
5. Sign out, play a game as a guest: the card should offer to sign in and nothing is saved.
6. Repeat step 1 on http://localhost:5173 to confirm local login too.

If login bounces you to the wrong URL, the Site URL / Redirect URLs in step 3b are almost always the cause.
