"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";

export default function MobileActionBar() {
  const pathname = usePathname();
  const [season, setSeason] = useState<"summer" | "winter">("summer");

  // keep season label in sync with your header toggle
  useEffect(() => {
    const saved = (localStorage.getItem("season") as "summer" | "winter" | null) ?? "summer";
    setSeason(saved === "winter" ? "winter" : "summer");

    const onSeason = (e: Event) => {
      const detail = (e as CustomEvent).detail as "summer" | "winter";
      if (detail === "winter" || detail === "summer") setSeason(detail);
    };
    window.addEventListener("seasonchange", onSeason);
    return () => window.removeEventListener("seasonchange", onSeason);
  }, []);

  // Hide the bar on privacy/terms to keep those pages cleaner (optional)
  const hideOn = ["/privacy", "/terms"];
  if (hideOn.includes(pathname)) return null;

  const quoteHref = "/contact#quote";
  const smsHref = SITE.textTel ? `sms:${SITE.textTel}` : `sms:${SITE.phoneTel}`;

  return (
    <div className="mobileActionBar" role="navigation" aria-label="Quick actions">
      <div className="mobileActionBar__inner">
        <a className="mabBtn mabBtn--ghost" href={`tel:${SITE.phoneTel}`} aria-label={`Call ${SITE.phoneDisplay}`}>
          <span className="mabIcon" aria-hidden="true">📞</span>
          <span className="mabText">
            <b>Call</b>
            <small>{SITE.phoneDisplay}</small>
          </span>
        </a>

        <a className="mabBtn mabBtn--ghost" href={smsHref} aria-label="Text us">
          <span className="mabIcon" aria-hidden="true">💬</span>
          <span className="mabText">
            <b>Text</b>
            <small>Fastest reply</small>
          </span>
        </a>

        <Link className="mabBtn mabBtn--primary" href={quoteHref} aria-label="Get a quote">
          <span className="mabIcon" aria-hidden="true">✅</span>
          <span className="mabText">
            <b>Quote</b>
            <small>{season === "winter" ? "Snow" : "Lawn"} estimate</small>
          </span>
        </Link>
      </div>
    </div>
  );
}
