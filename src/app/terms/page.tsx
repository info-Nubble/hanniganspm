export default function TermsPage() {
  return (
    <main>
      <section className="pageHero">
        <div className="container">
          <h1>Terms</h1>
          <p>Basic website terms for visitors.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="stack">
            <h2>Website use</h2>
            <p>This site provides general information about services. Content may change without notice.</p>
          </div>

          <div className="stack">
            <h2>No guarantees</h2>
            <p>Quotes and availability are confirmed directly with you. Photos and descriptions are illustrative.</p>
          </div>

          <div className="stack">
            <h2>Contact</h2>
            <p>
              Questions? Email <a href="mailto:info@hanniganspm.com">info@hanniganspm.com</a>.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
