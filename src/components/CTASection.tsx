import Link from "next/link";
import { SITE } from "@/lib/site";

export default function CTASection() {
  return (
    <section className="section">
      <div className="container">
        <div className="ctaPanel">
          <div>
            <h2>Want a simple plan and reliable service?</h2>
            <p>Send your address, what you want handled, and your timeline — we’ll reply fast with a clean quote.</p>
          </div>
          <div className="ctaBtns">
            <Link className="btn btn-primary" href="/contact#quote">
              Request a Quote
            </Link>
            <Link className="btn btn-soft" href="/services">
              See Services
            </Link>
            <a className="btn btn-ghost" href={`tel:${SITE.phoneTel}`}>
              Call {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
