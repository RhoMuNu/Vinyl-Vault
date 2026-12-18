import { signOut } from "./auth-actions";
import { cookies } from "next/headers";
import { authClient } from "../lib/auth";
import CopyForm from "./copy-form";

import CopyList, { type Copy } from "./copy-list";

export default async function CollectionPage({ searchParams }: PageProps<"/">) {
  const { error } = await searchParams;
  const jar = await cookies();
  const client = authClient({ getAll: () => jar.getAll(), setAll() { /* Proxy refreshes sessions. */ } });
  const { data: copies } = await client.from("owned_copies")
    .select("id, format, pressing, condition, purchase_price, currency, notes, albums!owned_copies_album_id_fkey(artist, title)")
    .order("created_at", { ascending: false })
    .overrideTypes<Copy[], { merge: false }>();
  return (
    <>
      <header className="masthead">
        <span className="brand">Vinyl Vault</span>
        <form action={signOut}><button type="submit">Sign out</button></form>
      </header>
      <main>
        <div className="collection-heading">
          <h1>My Collection</h1>
          <CopyForm />
        </div>
        {error === "sign-out" && <p role="alert">Sign-out failed. Please try again.</p>}
        {!copies ? (
          <p role="alert">Couldn’t load your collection. Reload to try again.</p>
        ) : copies.length ? (
          <CopyList copies={copies} />
        ) : (
        <section className="crate" aria-labelledby="crate-title">
          <div className="record-art" aria-hidden="true">
            <div className="disc" />
            <div className="sleeve" />
          </div>
          <div className="crate-copy">
            <h2 id="crate-title">Your crate is empty.</h2>
            <p>Your vinyl records, CDs, and cassettes will appear here.</p>
          </div>
        </section>
        )}
      </main>
    </>
  );
}
