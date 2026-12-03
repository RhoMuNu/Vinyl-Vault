export default function CollectionPage() {
  return (
    <>
      <header className="masthead">
        <span className="brand">Vinyl Vault</span>
      </header>
      <main>
        <h1>My Collection</h1>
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
