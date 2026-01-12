import Link from "next/link";
import { SITE } from "@/lib/site";

export default function Hero() {
  return (
    <section className="heroWrap">
      <div className="container">
        <div className="heroCard heroCard--premium">
          <div className="heroInner">
            <div>
              <div className="kicker">— {SITE.town.toUpperCase()} LAWN CARE &amp; SNOW REMOVAL</div>

              <h1 className="h1">Premium property maintenance for homeowners who want it done right.</h1>

              <p className="heroLead">
                Reliable lawn care, thorough fall cleanups, and winter snow removal — with clean finishes, consistent
                scheduling, and clear communication. Ideal for year-round homes, seasonal properties, and rentals.
              </p>

              <div className="trustRow" aria-label="Trust highlights">
                <span className="trustPill">Fully insured</span>
                <span className="trustPill">Local &amp; responsive</span>
                <span className="trustPill">Seasonal-home friendly</span>
              </div>

              <div className="featureStrip" aria-label="Highlights">
                <div className="item">
                  <b>Clean Finish</b>
                  <span>Trim, edge, blow-off hardscapes — every visit.</span>
                </div>
                <div className="item">
                  <b>Reliable Schedule</b>
                  <span>Weekly or bi-weekly service options.</span>
                </div>
                <div className="item">
                  <b>Seasonal Friendly</b>
                  <span>Perfect for second homes and rentals.</span>
                </div>
              </div>

              <div className="heroCtas">
                <Link className="btn btn-primary" href="/contact#quote">
                  Get a Free Quote
                </Link>
                <Link className="btn btn-soft" href="/services">
                  View Services
                </Link>
                <a className="btn btn-ghost" href={`tel:${SITE.phoneTel}`}>
                  Call Now
                </a>
              </div>

              <div className="seasonHint" aria-label="Season mode hint">
                <span className="seasonDot" />
                <span>
                  You’re viewing <b>season mode</b> — use the toggle in the header to switch.
                </span>
              </div>

              <div className="valueRow" aria-label="Service standards">
                <div className="valueCard">
                  <b>Local York, ME</b>
                  <span>Locally owned and operated.</span>
                </div>
                <div className="valueCard">
                  <b>Clear Communication</b>
                  <span>Quick replies — no guessing games.</span>
                </div>
                <div className="valueCard">
                  <b>Respectful</b>
                  <span>Property and neighbors treated right.</span>
                </div>
                <div className="valueCard">
                  <b>Consistent</b>
                  <span>Same standard every visit.</span>
                </div>
              </div>
            </div>

            <div className="heroRight">
              <div className="heroMedia heroMedia--premium">
                {/* Show/hide via CSS based on html[data-season] */}
                <img
                  className="heroImg heroImgSummer"
                  src="/assets/hero-summer.jpg"
                  alt="Lawn and yard services in York, Maine"
                />
                <img
                  className="heroImg heroImgWinter"
                  src="/assets/hero-winter.jpg"
                  alt="Snow removal services in York, Maine"
                />
              </div>

              <div className="panelCard panelCard--premium">
                <div className="panelTop">
                  <h3>Lawn &amp; Yard Services</h3>
                  <span className="badge">• Now booking</span>
                </div>
                <ul>
                  <li>Weekly &amp; bi-weekly lawn mowing</li>
                  <li>Edging, trimming &amp; lawn tidy-ups</li>
                  <li>Full fall leaf cleanup &amp; removal</li>
                  <li>Seasonal yard maintenance plans</li>
                  <li>Snow removal (driveways &amp; small lots)</li>
                </ul>
                <div className="panelNote">
                  <b>Not sure what you need?</b>
                  <div className="small">
                    Text your address + what you want handled. We’ll recommend a simple plan and schedule it.
                  </div>
                </div>
              </div>

              <div className="ctaBar ctaBar--premium">
                <div>
                  <b>Ready for a quote?</b>
                  <span>Tell us your address, what you want handled, and your timeline.</span>
                </div>
                <div className="ctaBtns">
                  <Link className="btn btn-primary" href="/contact#quote">
                    Get a Free Quote
                  </Link>
                  <a className="btn" href={`tel:${SITE.phoneTel}`}>
                    Call {SITE.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* premium divider */}
          <div className="heroDivider" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
