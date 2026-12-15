# Vinyl Vault

A responsive collection app for vinyl records, CDs, and cassettes. Returning collectors sign in with email and password to open My Collection at `/`.

## Local setup

Use Node.js 22.12 or newer and npm. Copy `.env.example` to `.env.local` in the repository root. Set `SUPABASE_URL` to your project's API URL and `SUPABASE_PUBLISHABLE_KEY` to its publishable key. For a local Supabase stack, use the API URL and publishable key from `supabase status`.

Apply the SQL files in `supabase/migrations` in timestamp order to the same Supabase project. For a local stack, run `supabase migration up` from the project root. For a hosted project, run any pending files in its SQL Editor.

Enable the Email provider in Supabase Auth. For a new project, create a confirmed collector with an email and password under Authentication → Users. From the repository root, install dependencies and start the app.

```sh
npm ci
npm run dev
```

Open [My Collection](http://localhost:3000) and sign in. Reload the page or open the same URL in a second tab to verify the session persists. Select **Sign out**, then revisit the collection URL in either tab. The app should return to sign-in. Stop the server with Ctrl+C.

## Verify a clean checkout

After `npm ci`, run the standalone type check. It generates Next.js route types before invoking TypeScript. Start the development server as above and check the page at phone and desktop widths. Stop it before building and serving the production app.

```sh
npm run typecheck
npm run build
npm start
```

The production server serves the same page at [localhost:3000](http://localhost:3000).
