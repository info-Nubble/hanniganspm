import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Services | Hannigan's Property Maintenance, LLC",
  description:
    "Professional lawn care, fall cleanups, seasonal maintenance, and snow removal in York, Maine. Reliable, insured, and built for coastal homes.",
};

export default function ServicesPage() {
  return (
    <main>
      {/* ===== Services Hero (Sales-focused) ===== */}
      <section className="pageHero">
        <div className="container">
          <div className="stack" style={{ maxWidth: 900 }}>
            <div className="kicker">— Services</div>
            <h1>Property maintenance done right — every season</h1>
            <p className="lead">
              Reliable lawn care, seasonal cleanups, and snow removal for homeowners and seasonal residents across
              York and the Southern Maine coast. Clean finishes, consistent scheduling, and clear communication.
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

      {/* ===== Core Services + Decision Column ===== */}
      <section className="section">
        <div className="container">
          <div className="heroCard" style={{ padding: 22 }}>
            <div className="heroInner" style={{ gridTemplateColumns: "1.1fr .9fr" }}>
              {/* LEFT: SERVICES */}
              <div className="pad">
                <div className="stack">
                  <h2>Lawn Care</h2>
                  <ul className="bullets">
                    <li>Weekly &amp; bi-weekly mowing</li>
                    <li>Edging, trimming, and cleanup</li>
                    <li>Blow-off walkways &amp; hardscapes</li>
                    <li>Consistent finished look — every visit</li>
                  </ul>
                </div>

                <div className="stack">
                  <h2>Fall Cleanups</h2>
                  <ul className="bullets">
                    <li>Full leaf pickup &amp; removal</li>
                    <li>Brush and debris cleanup</li>
                    <li>Winter-ready property prep</li>
                    <li>One-time or scheduled visits</li>
                  </ul>
                </div>

                <div className="stack">
                  <h2>Seasonal Maintenance</h2>
                  <ul className="bullets">
                    <li>Spring cleanup</li>
                    <li>Mulching &amp; bed maintenance</li>
                    <li>Rental &amp; second-home tidy-ups</li>
                    <li>Curb appeal improvements</li>
                  </ul>
                </div>

                <div className="stack">
                  <h2>Snow Removal</h2>
                  <ul className="bullets">
                    <li>Driveways &amp; small lots</li>
                    <li>Priority routes (limited availability)</li>
                    <li>Call or text for current openings</li>
                  </ul>
                </div>
              </div>

              {/* RIGHT: WHY CHOOSE US */}
              <aside className="pad">
                <div className="panelCard">
                  <div className="panelTop">
                    <h3>Why homeowners choose Hannigan’s</h3>
                    <span className="badge">● Trusted</span>
                  </div>
                  <ul>
                    <li><b>Fully insured</b> — peace of mind every visit</li>
                    <li><b>Reliable schedules</b> — no guessing games</li>
                    <li><b>Clean finishes</b> — trim, edge, blow-off included</li>
                    <li><b>Fast communication</b> — call or text</li>
                    <li><b>Seasonal-home friendly</b> — perfect for second homes</li>
                  </ul>
                </div>

                <div className="panelCard" style={{ marginTop: 14 }}>
                  <div className="panelTop">
                    <h3>How it works</h3>
                    <span className="badge">● Simple</span>
                  </div>
                  <ol className="steps">
                    <li><b>Contact us</b> with your address &amp; needs</li>
                    <li><b>Quick plan</b> — frequency + scope</li>
                    <li><b>Schedule</b> — consistent service</li>
                    <li><b>Maintain</b> — clean results every visit</li>
                  </ol>
                </div>

                <div className="panelCard" style={{ marginTop: 14 }}>
                  <div className="panelTop">
                    <h3>Service area</h3>
                    <span className="badge">{SITE.town}</span>
                  </div>
                  <p className="small">{SITE.serviceAreaShort}</p>

                  <div className="ctaBtns" style={{ marginTop: 10 }}>
                    <Link className="btn btn-primary" href="/contact#quote">
                      Get a Free Quote
                    </Link>
                    <a className="btn btn-ghost" href={`tel:${SITE.phoneTel}`}>
                      Call {SITE.phoneDisplay}
                    </a>
                  </div>
                </div>
              </aside>
            </div>

            {/* CTA STRIP */}
            <div className="ctaBar">
              <div>
                <b>Not sure what you need?</b>
                <span>
                  Tell us your address and what you want handled. We’ll recommend the right plan and schedule it.
                </span>
              </div>
              <div className="ctaBtns">
                <Link className="btn btn-primary" href="/contact#quote">
                  Get a Free Quote
                </Link>
                <a className="btn btn-ghost" href={`tel:${SITE.phoneTel}`}>
                  Call {SITE.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Pricing Expectations ===== */}
      <section className="section">
        <div className="container">
          <div className="sectionHead">
            <h2>Pricing &amp; scheduling — what to expect</h2>
            <p>
              Pricing depends on property size, scope, and frequency. Most homeowners choose weekly or bi-weekly lawn
              care combined with seasonal cleanups for best results.
            </p>
          </div>

          <div className="cardGrid">
            <div className="card">
              <div className="title">Weekly / Bi-weekly service</div>
              <p className="desc">Most consistent results with a clean finish every visit.</p>
            </div>
            <div className="card highlight">
              <div className="title">Seasonal cleanups</div>
              <p className="desc">Leaf removal, debris cleanup, and winter prep.</p>
            </div>
            <div className="card">
              <div className="title">Snow removal</div>
              <p className="desc">Driveways and small lots. Priority routes are limited.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
