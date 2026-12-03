import { signOut } from "./auth-actions";

export default async function CollectionPage({ searchParams }: PageProps<"/">) {
  const { error } = await searchParams;
  return (
    <>
      <header className="masthead">
        <span className="brand">Vinyl Vault</span>
        <form action={signOut}><button type="submit">Sign out</button></form>
      </header>
      <main>
        <h1>My Collection</h1>
        {error === "sign-out" && <p role="alert">Sign-out failed. Please try again.</p>}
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
      </main>
    </>
  );
}
