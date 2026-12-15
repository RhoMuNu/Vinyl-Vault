import { signOut } from "./auth-actions";
import { cookies } from "next/headers";
import { authClient } from "../lib/auth";
import CopyForm from "./copy-form";

type Copy = {
  id: string;
  format: "vinyl" | "cd" | "cassette";
  pressing: string | null;
  albums: { artist: string; title: string };
};

const formats = { vinyl: "Vinyl", cd: "CD", cassette: "Cassette" };

export default async function CollectionPage({ searchParams }: PageProps<"/">) {
  const { error } = await searchParams;
  const jar = await cookies();
  const client = authClient({ getAll: () => jar.getAll(), setAll() { /* Proxy refreshes sessions. */ } });
  const { data: copies } = await client.from("owned_copies")
    .select("id, format, pressing, albums!owned_copies_album_id_fkey(artist, title)")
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
          <ul className="copies">
            {copies.map(copy => (
              <li key={copy.id}>
                <div>
                  <h2>{copy.albums.title}</h2>
                  <p>{copy.albums.artist}</p>
                </div>
                <div>
                  <strong>{formats[copy.format]}</strong>
                  {copy.pressing && <p>{copy.pressing}</p>}
                </div>
              </li>
            ))}
          </ul>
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
