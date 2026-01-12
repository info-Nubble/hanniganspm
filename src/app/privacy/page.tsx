export default function PrivacyPage() {
  return (
    <main>
      <section className="pageHero">
        <div className="container">
          <h1>Privacy Policy</h1>
          <p>Plain-English privacy policy for a small local service business.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="stack">
            <h2>Information we collect</h2>
            <p>If you contact us, we may collect your name, phone number, email address, and service address.</p>
          </div>

          <div className="stack">
            <h2>How we use it</h2>
            <p>We use your information to respond to your request, schedule service, and provide quotes/invoices.</p>
          </div>

          <div className="stack">
            <h2>Sharing</h2>
            <p>We do not sell your information. We may share it only with service providers we use to operate (for example, email/hosting), and only as needed.</p>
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
