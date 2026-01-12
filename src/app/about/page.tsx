import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "About | Hannigan's Property Maintenance, LLC",
  description:
    "Local, reliable property maintenance in York, Maine. Clean finishes, consistent scheduling, and clear communication.",
};

export default function AboutPage() {
  return (
    <main>
      {/* ===== About Hero (Decision reinforcement) ===== */}
      <section className="pageHero">
        <div className="container">
          <div className="stack" style={{ maxWidth: 900 }}>
            <div className="kicker">— About</div>
            <h1>Reliable property maintenance, without the guessing games</h1>
            <p className="lead">
              Hannigan’s Property Maintenance serves homeowners and seasonal residents across York and the Southern Maine
              coast. We focus on consistency, clean finishes, and clear communication — so you don’t have to worry about
              your property.
            </p>

            <div className="ctaBtns" style={{ marginTop: 14 }}>
              <Link className="btn btn-primary" href="/contact#quote">
                Get a Free Quote
              </Link>
              <a className="btn btn-ghost" href={`tel:${SITE.phoneTel}`}>
                Call {SITE.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== What We Believe ===== */}
      <section className="section">
        <div className="container">
          <div className="heroCard" style={{ padding: 22 }}>
            <div className="heroInner" style={{ gridTemplateColumns: "1.1fr .9fr" }}>
              {/* LEFT */}
              <div className="pad">
                <div className="kicker">— What to expect</div>

                <div className="cardGrid" style={{ gridTemplateColumns: "1fr", marginTop: 14 }}>
                  <div className="card">
                    <div className="title">Clear communication</div>
                    <p className="desc">
                      Straightforward scheduling, fast replies by call or text, and no guessing about what’s happening
                      on your property.
                    </p>
                  </div>

                  <div className="card">
                    <div className="title">Consistent results</div>
                    <p className="desc">
                      The same clean standard every visit — trim, edge, and blow-off included.
                    </p>
                  </div>

                  <div className="card">
                    <div className="title">Respectful presence</div>
                    <p className="desc">
                      Careful around neighbors, property lines, and seasonal rentals. Professional on every job.
                    </p>
                  </div>
                </div>

                <div className="quoteBanner" style={{ marginTop: 18 }}>
                  <div>
                    <b>Have questions or special requests?</b>
                    <span>Call or text — you’ll get a real response, fast.</span>
                  </div>
                  <div className="ctaBtns">
                    <Link className="btn btn-soft" href="/contact#quote">
                      Request a Quote
                    </Link>
                    <a className="btn btn-ghost" href={`tel:${SITE.phoneTel}`}>
                      Call {SITE.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              {/* RIGHT: DECISION SUPPORT */}
              <aside className="pad">
                <div className="panelCard">
                  <div className="panelTop">
                    <h3>Who we’re a great fit for</h3>
                    <span className="badge">● Ideal clients</span>
                  </div>
                  <ul>
                    <li>Homeowners who want it done right</li>
                    <li>Second homes &amp; seasonal properties</li>
                    <li>Rental properties that need consistency</li>
                    <li>Weekly or bi-weekly maintenance plans</li>
                  </ul>
                </div>

                <div className="panelCard" style={{ marginTop: 14 }}>
                  <div className="panelTop">
                    <h3>Service area</h3>
                    <span className="badge">{SITE.town}</span>
                  </div>
                  <p className="small">{SITE.serviceAreaShort}</p>
                </div>

                <div className="panelCard" style={{ marginTop: 14 }}>
                  <div className="panelTop">
                    <h3>Professional standards</h3>
                    <span className="badge">● Fully insured</span>
                  </div>
                  <p className="small">
                    We take pride in showing up prepared, communicating clearly, and treating every property with
                    respect.
                  </p>

                  <div className="ctaBtns" style={{ marginTop: 12 }}>
                    <Link className="btn btn-primary" href="/services">
                      View Services
                    </Link>
                    <Link className="btn btn-ghost" href="/contact#quote">
                      Get a Quote
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
