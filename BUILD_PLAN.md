# Vinyl Vault build plan

The first release should let a collector catalog a crate of physical music and check what they own while browsing a shop. The collector interview in Requirements 2 suggests two problems worth testing early. People forget what they own, and finding their exact pressing can take enough effort that they abandon the catalog.

## First release

Start with one responsive web app. Use the mobile mockup for adding copies and the web mockup for browsing a larger collection. Support vinyl, CDs, and cassettes in the collection. Focus the first guided edition-matching experiment on vinyl.

TypeScript is the working language choice for the browser interface and server-side application code. Enable strict type checking from the first commit. Model a copy whose pressing is unknown explicitly so the collection can save it and the lookup screen can explain what is known.

Use Next.js with the App Router as the web framework. Build the interface with React components and keep external catalog requests on the server. Supabase is the proposed provider for PostgreSQL and authentication. Use SQL migrations for the schema and database policies that keep private copies scoped to their owner. Revisit a native app if real-device testing shows that browser scanning gets in collectors’ way.

| Milestone | Build | Ready when |
| --- | --- | --- |
| 1. My first crate | Sign-in, My Collection, manual add, edit, and search. Start with artist, album, and format. Make condition, pressing, purchase price, currency, and notes optional. | On a phone, a collector adds two copies of one album, edits one, signs out, and can find both after signing back in. A second account can access only its own copies. |
| 2. Find my edition | Compare catalog coverage against a crate of known records. Add barcode entry and camera scanning, artist/title search, a short list of plausible editions, and visible identifying details such as catalog number and label text. Allow an album to be saved with its pressing unresolved. | Try a unique match, two similar pressings, a missing barcode, camera permission denied, and an unavailable catalog. Each path allows the collector to save or finish later. Resolving a pressing later preserves the original copy and its notes. |
| 3. Use it in a shop | Surface owned copies during lookup. Add fast collection search and format filters. Show edition and condition when the collector opens a result. | A collector looking up a record can distinguish an album they already own, a different edition they own, and an entry whose edition is unknown. |
| 4. Pilot | Give five collectors the app and ask each to catalog ten of their own items. Include older releases and multiple editions. Leave it with them for a week. | Record time per item, confirmed wrong matches, abandoned entries, and whether anyone independently adds more records or checks their collection while shopping. Use those observations to pick the next change. |

## Data decisions

- An **album** groups editions of a work. A **release** identifies an edition by format and available identifiers such as label, catalog number, barcode, and country. Several releases may share a barcode.
- An **owned copy** belongs to one collector. Link it to an album and optionally a release. Keep condition, purchase details, and notes on the copy so two copies of one pressing can differ.
- Keep external catalog IDs and their source on matched releases. Confirm usage rights and coverage before choosing a provider. Discogs distinguishes catalog metadata from restricted marketplace data, including sales history. Evaluate valuation and image rights separately. [Discogs API terms](https://support.discogs.com/hc/en-us/articles/360009334593-API-Terms-of-Use)

## After the collector pilot

1. **Valuation** — Requires a usable source of comparable sales. Show a range, currency, source, and date for matched releases. Show how many copies have estimates when totaling a collection. Keep unknown values visibly unknown.
2. **Selling from a collection** — Start with a draft listing created from an owned copy. Add photos, media and sleeve condition, asking price, and seller description. Pilot with a small group of buyers and sellers before adding checkout.
3. **Purchases** — Add payments, shipping, cancellations, and order history. Verify that two buyers cannot purchase the same copy and that retrying a payment notification cannot complete an order twice.
4. **Record stores** — Pilot with one shop before building bulk import, quantity tracking, and alerts for releases collectors want. Check that a sale in the shop removes unavailable stock online.

## Git commit milestones

Each checkbox is one proposed commit. The text in backticks is its suggested Git subject. Check it off when the change passes the check on that line. The first four groups form the pilot release. Use the pilot findings to revisit the order of groups 5–8.

### 1. My first crate

- [x] `chore(app): scaffold the Next.js App Router project` — Create a responsive My Collection page, enable strict TypeScript checking, and document local setup. From a clean checkout, run the type check, start the app, and build it successfully.
- [x] `feat(auth): add collector sign-in and sign-out` — Connect Supabase Auth. Verify a returning collector can open My Collection and signing out closes access.
- [x] `feat(db): model albums, releases, and private owned copies` — Add migrations and owner policies together. Using two accounts, verify one can store two copies of an album while the other cannot read or change either copy.
  - [x] `feat(collection): add a copy manually and list it` — Accept artist, album, and format, with pressing optional. Save a vinyl record, CD, and cassette and find all three after reloading.
- [x] `feat(collection): view and edit copy details` — Add condition, pressing details, purchase price and currency, and notes. Edit one of two copies and verify the other retains its original details.
- [ ] `feat(collection): search owned copies by artist or album` — Search the signed-in collection and handle an empty result. On phone and desktop, find both copies after signing out and back in.

### 2. Find my edition

- [ ] `docs(catalog): evaluate release data on a sample crate` — Compare candidate sources using known pressings, shared barcodes, and older records. Record coverage, permitted uses, and the provider decision before writing an integration.
- [ ] `feat(catalog): search releases by barcode or artist and title` — Connect typed lookup to server-side catalog requests. Verify that unique, multiple, empty, and unavailable results are distinguishable and manual entry stays reachable.
- [ ] `feat(collection): compare editions and confirm a pressing` — Show identifying label text and catalog numbers. Save either a selected edition or an unresolved copy, then resolve it later while preserving its ID, notes, and purchase details.
- [ ] `feat(scanner): look up a barcode with the phone camera` — Send a successful read through the same lookup as typed input. On a phone, try a readable barcode, an unreadable one, and denied camera access.

### 3. Use it in a shop

- [ ] `feat(lookup): show which editions the collector owns` — For each candidate, distinguish an exact owned release, another edition, an unresolved copy of the album, and no recorded copy. Exercise all four cases, including an album with multiple owned copies.
- [ ] `feat(lookup): open owned copy details from a result` — Show edition and condition for each owned copy. Verify that returning from details restores the original lookup results.
- [ ] `feat(collection): filter search results by format` — Combine format and text search. On a phone, narrow a mixed collection to one format, clear the filter, and confirm the original query still applies.

### 4. Collector pilot

- [ ] `docs(pilot): define the crate test and observation sheet` — Prepare tasks for five collectors with ten items each. Include a timing field, verified edition errors, abandoned entries, and a one-week follow-up about voluntary use.
- [ ] `chore(pilot): prepare a shareable pilot build` — Document setup for the chosen host and pilot database. Verify sign-in, persistent saves, and camera lookup over HTTPS on a participant’s phone before running sessions.
- [ ] `docs(pilot): summarize observed use and choose the next change` — After the sessions and follow-up, commit anonymized results, distinguishing observed behavior from participant reports. Tie the next ticket to a concrete finding.

### 5. Valuation

- [ ] `docs(valuation): assess comparable sales coverage and reuse rights` — Check a sample of matched releases and document which sales data can support the intended use. Proceed with estimates once a suitable source is available.
- [ ] `feat(valuation): show a sourced price range per release` — Display range, currency, source, and date. Verify an unmatched copy or a release without comparable sales shows an unknown value.
- [ ] `feat(valuation): summarize priced copies by currency` — Total eligible copies and show coverage. Check a crate with two copies of one release, an unknown value, and more than one currency.

### 6. Selling from a collection

- [ ] `feat(listings): draft a listing from an owned copy` — Preserve the link to the copy and capture price, description, and separate media and sleeve grades. Verify only its owner can edit the draft.
- [ ] `feat(listings): attach photos and publish a listing` — Validate required listing details and support withdrawal. Confirm drafts stay private and a withdrawn listing disappears from public inventory.
- [ ] `feat(marketplace): browse and filter available listings` — Show release, photos, price, condition, and seller. Have pilot buyers find a specific copy and pilot sellers publish and withdraw one before starting checkout.

### 7. Purchases

- [ ] `feat(orders): reserve an available copy for checkout` — Create a pending order with shipping cost and destination. Attempt two simultaneous reservations and verify only one succeeds, then verify an expired reservation releases the copy.
- [ ] `feat(payments): reconcile checkout and payment events` — Use provider test mode. Verify payment completes the order once, replayed events are harmless, and a late success after expiry is reconciled without selling a copy twice.
- [ ] `feat(orders): add shipping status and order history` — Persist fulfillment updates and show them to buyer and seller. Verify an unrelated account cannot view the order or shipping details.
- [ ] `feat(orders): handle cancellations and refunds` — Try cancellation before payment and refund after payment. Verify payment, order, and inventory states remain consistent after retries.

### 8. Record stores

- [ ] `docs(stores): map one shop’s inventory workflow` — Walk through intake, online listing, and an in-store sale with a shop. Record how it identifies stock and an agreed method for reporting sales.
- [ ] `feat(stores): add shop profiles and stock quantities` — Restrict stock changes to authorized staff. Verify a shop can track several copies of one release and another shop cannot edit them.
- [ ] `feat(stores): import inventory from CSV` — Preview changes and report row errors. Re-import a corrected file and verify stock is counted once.
- [ ] `feat(stores): update availability after in-store sales` — Use the pilot shop’s agreed workflow. Sell its last unit and verify it disappears from available listings and cannot be reserved online.
- [ ] `feat(stores): notify collectors when wanted releases arrive` — Let collectors watch a release. Verify a newly available matching pressing produces one alert and a different pressing produces none.
