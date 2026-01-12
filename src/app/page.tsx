import Link from "next/link";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import ServiceCards from "@/components/ServiceCards";
import PricingPlans from "@/components/PricingPlans";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";


export const metadata = {
  title: "Hannigan's Property Maintenance, LLC | York, Maine",
  description:
    "Lawn care, fall cleanups, seasonal property maintenance, and snow removal in York, Maine and nearby coastal communities.",
};

export default function HomePage() {
  return (
    <>
      <section className="heroWrap">
        <div className="container">
          <div className="heroCard">
            <div className="heroInner">
              <div>
                <div className="kicker">— YORK, MAINE LAWN CARE &amp; SNOW REMOVAL</div>

                <h1 className="h1">
                  Premium property maintenance for homeowners who want it done right.
                </h1>

                <p className="heroLead">
                  Reliable lawn care, thorough fall cleanups, and winter snow removal — with clean finishes,
                  consistent scheduling, and clear communication. Ideal for year-round homes, seasonal properties,
                  and rentals.
                </p>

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
                  <Link className="btn btn-primary" href="/contact">
                    Get a Free Quote
                  </Link>
                  <Link className="btn btn-soft" href="/services">
                    View Services
                  </Link>
                  <a className="btn btn-ghost" href="tel:+12072515385">
                    Call Now
                  </a>
                </div>

                <div className="seasonHint" aria-label="Season mode hint">
                  <span className="seasonDot" />
                  <span>
                    You’re viewing <b>season mode</b> — tap the toggle in the header to switch.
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
                <div className="heroMedia">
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

                <div className="panelCard">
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

                <div className="ctaBar">
                  <div>
                    <b>Ready for a quote?</b>
                    <span>Tell us your address, what you want handled, and your timeline.</span>
                  </div>
                  <div className="ctaBtns">
                    <Link className="btn btn-primary" href="/contact">
                      Get a Free Quote
                    </Link>
                    <a className="btn" href="tel:+12072515385">
                      Call (207) 251-5385
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="section" style={{ paddingTop: 22 }}>
              <h2 style={{ margin: 0 }}>Services built for the Maine seasons</h2>
              <p className="small" style={{ marginTop: 8 }}>
                Focused on lawn care, leaf removal, seasonal maintenance, and winter snow removal in York and nearby
                coastal communities.
              </p>

              <div className="cardGrid">
                <div className="card">
                  <div className="title">Lawn Care</div>
                  <div className="desc">
                    Consistent mowing, trimming, edging, and a clean finish every visit.
                  </div>
                  <div className="stack">
                    <Link href="/services">See details →</Link>
                  </div>
                </div>

                <div className="card highlight">
                  <div className="title">Fall Cleanups</div>
                  <div className="desc">
                    Full leaf removal, debris cleanup, and winter-ready prep.
                  </div>
                  <div className="stack">
                    <Link href="/services">See details →</Link>
                  </div>
                </div>

                <div className="card">
                  <div className="title">Seasonal Maintenance</div>
                  <div className="desc">
                    Spring cleanup, beds, mulching, weeding, and tidy-ups.
                  </div>
                  <div className="stack">
                    <Link href="/services">See details →</Link>
                  </div>
                </div>
              </div>

              <h2 style={{ marginTop: 26, marginBottom: 0 }}>FAQ</h2>
              <div className="faqGrid">
                <div className="faqItem">
                  <b>Do you service seasonal homes?</b>
                  <p>
                    Yes — we’re a great fit for second homes and rentals that need consistent maintenance and clean
                    curb appeal.
                  </p>
                </div>
                <div className="faqItem">
                  <b>How do you price jobs?</b>
                  <p>
                    Pricing depends on property size, scope, and frequency. Send your address and what you want
                    handled for a quick quote.
                  </p>
                </div>
                <div className="faqItem">
                  <b>What areas do you cover?</b>
                  <p>
                    York, York Beach, Cape Neddick, and nearby Southern Maine coastal communities.
                  </p>
                </div>
                <div className="faqItem">
                  <b>What’s the fastest way to reach you?</b>
                  <p>Call or text. You’ll get the fastest response that way.</p>
                </div>
              </div>

              <div className="quoteBanner">
                <div>
                  <b>Want a simple plan and reliable service?</b>
                  <span>Request a quote and we’ll recommend the right schedule.</span>
                </div>
                <div className="ctaBtns">
                  <Link className="btn btn-soft" href="/contact">
                    Request a Quote
                  </Link>
                  <Link className="btn" href="/services">
                    See Services
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
