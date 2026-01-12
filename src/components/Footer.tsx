import Link from "next/link";
import { SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="siteFooter">
      <div className="container footerGrid">
        <div>
          <div className="footerTitle">Hannigan&apos;s Property Maintenance, LLC</div>
          <div className="small">
            Lawn care, fall cleanups, and seasonal yard maintenance in York, Maine and nearby coastal communities.
          </div>

          <div className="creditPill">
            <span className="dot" />
            <span className="small">
              Site design &amp; build by{" "}
              <a href="https://nubbletechnology.com" target="_blank" rel="noopener noreferrer">
                Nubble Technology
              </a>
            </span>
          </div>
        </div>

        <div>
          <div className="footerTitle">Contact</div>
          <div className="small">
            <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>
          </div>
          <div className="small">
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </div>
          <div className="small">
            <b>Fully insured</b>
          </div>
          <div className="small">{SITE.town}</div>
        </div>

        <div>
          <div className="footerTitle">Links</div>
          <div className="footerLinks">
            <Link href="/services">Services</Link>
            <Link href="/about">About</Link>
            <Link href="/contact#quote">Request a Quote</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
        </div>
      </div>

      <div className="container bottomRow">
        <div>© {new Date().getFullYear()} Hannigan&apos;s Property Maintenance, LLC. All rights reserved.</div>
        <div>
          York, Maine • <a href={`mailto:${SITE.email}`}>{SITE.email}</a> •{" "}
          <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>
        </div>
      </div>
    </footer>
  );
}
