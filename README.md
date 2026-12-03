# Vinyl Vault

A responsive collection app for vinyl records, CDs, and cassettes. The first milestone serves the My Collection empty state at `/` using the Next.js App Router and strict TypeScript.

## Local setup

Use Node.js 22.12 or newer and npm. From the repository root, install the locked dependencies and start the development server.

```sh
npm ci
npm run dev
```

Open [My Collection](http://localhost:3000). Stop the server with Ctrl+C. This milestone runs without a database or API credentials.

## Verify a clean checkout

After `npm ci`, run the standalone type check. It generates Next.js route types before invoking TypeScript. Start the development server as above and check the page at phone and desktop widths. Stop it before building and serving the production app.

```sh
npm run typecheck
npm run build
npm start
```

The production server serves the same page at [localhost:3000](http://localhost:3000).
