"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Props = {
  phoneTel: string;
  phoneDisplay: string;
  textTel: string;
  email: string;
  town: string;
  serviceAreaShort: string;
};

export default function ContactClient({
  phoneTel,
  phoneDisplay,
  textTel,
  email,
  town,
  serviceAreaShort,
}: Props) {
  const [copied, setCopied] = useState(false);

  const mailHref = `mailto:${email}`;

  const smsPrefill = useMemo(() => {
    const msg = encodeURIComponent(
      `Hi Hannigan’s — I’d like a quote.\nAddress:\nService(s): (lawn / cleanup / snow)\nSchedule: (weekly / bi-weekly / one-time)\nTimeline:\nNotes:`
    );
    return `sms:${textTel}?&body=${msg}`;
  }, [textTel]);

  const quoteTemplate = useMemo(() => {
    return `QUOTE REQUEST
Name:
Best contact (phone/email):
Service address:
Service(s) needed: (lawn care / cleanup / snow removal)
Preferred schedule: (weekly / bi-weekly / one-time)
Timeline:
Details: (gates, pets, driveway size, parking, etc.)`;
  }, []);

  const copyTemplate = async () => {
    try {
      await navigator.clipboard.writeText(quoteTemplate);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      // ignore
    }
  };

  return (
    <main>
      <section className="pageHero">
        <div className="container">
          <div style={{ maxWidth: 900 }}>
            <h1>Contact</h1>
            <p className="lead">
              Fastest response: <b>text</b>. For a quote, send your address + what you want handled.
            </p>

            <div className="ctaBtns" style={{ marginTop: 14 }}>
              <a className="btn btn-primary" href={smsPrefill}>
                Text for a Quote
              </a>
              <a className="btn btn-soft" href={`tel:${phoneTel}`}>
                Call {phoneDisplay}
              </a>
              <a className="btn btn-ghost" href={mailHref}>
                Email
              </a>
            </div>

            {/* What happens next (reduces hesitation) */}
            <div className="stepsMini" style={{ marginTop: 14 }}>
              <div>
                <b>1)</b> Text your address + service
              </div>
              <div>
                <b>2)</b> We reply with a plan + price range
              </div>
              <div>
                <b>3)</b> Schedule service (weekly / bi-weekly / one-time)
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="quote">
        <div className="container">
          <div className="contactGrid">
            {/* LEFT */}
            <div className="card pad">
              <div className="pillRow">
                <div className="pill">● Fully insured</div>
                <div className="pill pillSoft">⚡ Fast reply by text</div>
              </div>

              <h2 style={{ marginTop: 12 }}>Call or text</h2>

              <p className="big" style={{ marginBottom: 8 }}>
                <a href={`tel:${phoneTel}`}>{phoneDisplay}</a>
              </p>

              <p style={{ marginTop: 0 }}>
                <a href={mailHref}>{email}</a>
              </p>

              <p>
                <b>{town}</b>
              </p>

              <div className="cardGrid" style={{ gridTemplateColumns: "1fr", marginTop: 14 }}>
                <div className="card">
                  <div className="title">Fastest quote method</div>
                  <p className="desc">
                    Text your <b>address</b> + the service needed (lawn, cleanup, snow). We’ll respond fast.
                  </p>
                </div>

                <div className="card">
                  <div className="title">Service area</div>
                  <p className="desc">{serviceAreaShort}</p>

                  {/* Service area chips (feels more real/premium) */}
                  <ul className="areaList">
                    <li>York</li>
                    <li>York Beach</li>
                    <li>Cape Neddick</li>
                    <li>Ogunquit</li>
                    <li>Wells</li>
                    <li>Eliot</li>
                    <li>Kittery</li>
                  </ul>
                </div>
              </div>

              <div className="ctaBtns" style={{ marginTop: 12 }}>
                <a className="btn btn-primary" href={smsPrefill}>
                  Text Now
                </a>
                <a className="btn btn-ghost" href={`tel:${phoneTel}`}>
                  Call
                </a>
              </div>
            </div>

            {/* RIGHT */}
            <div className="card pad">
              <h2>Request a quote</h2>
              <p className="small" style={{ marginTop: 6, maxWidth: 680 }}>
                Text is the fastest. If you prefer email, copy the template and paste it.
              </p>

              <div className="quoteBox" style={{ marginTop: 14 }}>
                <div className="quoteBoxTop">
                  <b>Copy quote request template</b>
                  <button className="btn btn-soft" type="button" onClick={copyTemplate}>
                    {copied ? "Copied ✓" : "Copy"}
                  </button>
                </div>

                <textarea
                  className="quoteTextarea"
                  readOnly
                  rows={10}
                  value={quoteTemplate}
                  aria-label="Quote request template"
                />

                <div className="ctaBtns" style={{ marginTop: 12 }}>
                  <a className="btn btn-primary" href={smsPrefill}>
                    Text With Template
                  </a>
                  <a className="btn btn-ghost" href={mailHref}>
                    Email Us
                  </a>
                  <Link className="btn btn-ghost" href="/services">
                    View Services
                  </Link>
                </div>
              </div>

              <div className="small" style={{ marginTop: 14, opacity: 0.8 }}>
                Tip: Include gate codes, pets, driveway size, and your preferred schedule. It speeds up the quote.
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
