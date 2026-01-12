"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { SITE } from "@/lib/site";

type Season = "summer" | "winter";

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [season, setSeason] = useState<Season>("summer");

  const nav = useMemo(
    () => [
      { href: "/", label: "Home" },
      { href: "/services", label: "Services" },
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
    ],
    []
  );

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  useEffect(() => {
    const saved = localStorage.getItem("season") as Season | null;
    const initial: Season = saved === "winter" || saved === "summer" ? saved : "summer";
    setSeason(initial);
    document.documentElement.setAttribute("data-season", initial);

    // close menu on route change
    setMenuOpen(false);
  }, [pathname]);

  // lock scroll when menu open
  useEffect(() => {
    document.documentElement.classList.toggle("noScroll", menuOpen);
    document.body.classList.toggle("noScroll", menuOpen);
    return () => {
      document.documentElement.classList.remove("noScroll");
      document.body.classList.remove("noScroll");
    };
  }, [menuOpen]);

  // sticky polish (adds .isStuck after small scroll)
  useEffect(() => {
    const header = document.querySelector(".siteHeader");
    if (!header) return;

    const onScroll = () => header.classList.toggle("isStuck", window.scrollY > 6);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleSeason = () => {
    const next: Season = season === "winter" ? "summer" : "winter";
    setSeason(next);
    document.documentElement.setAttribute("data-season", next);
    localStorage.setItem("season", next);
    window.dispatchEvent(new CustomEvent("seasonchange", { detail: next }));
  };

  return (
    <>
      <header className="siteHeader">
        <div className="container">
          <div className="headerBar headerBar--premium">
            <div className="headerInner">
              <Link className="brand" href="/" aria-label="Home">
                <span className="brandMark">
                  <img src="/assets/logo.jpg" alt="Hannigan's truck logo" />
                </span>
                <span className="brandText">
                  <b>Hannigan&apos;s Property Maintenance</b>
                  <span>
                    Lawn Care • Cleanups • Snow Removal • {SITE.town}
                  </span>
                </span>
              </Link>

              <nav className="navLinks" aria-label="Primary">
                {nav.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={active ? "active" : undefined}
                      aria-current={active ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="headerCtas">
                {/* Mobile menu button */}
                <button
                  className="menuBtn iconBtn"
                  type="button"
                  aria-label="Open menu"
                  aria-controls="mobileMenu"
                  aria-expanded={menuOpen ? "true" : "false"}
                  onClick={() => setMenuOpen(true)}
                >
                  ☰
                </button>

                {/* Desktop CTAs */}
                <Link className="btn btn-primary headerQuoteBtn" href="/contact#quote">
                  Get a Quote
                </Link>

                <a className="phoneBox" href={`tel:${SITE.phoneTel}`} aria-label={`Call ${SITE.phoneDisplay}`}>
                  <span className="phoneLabel">Call</span>
                  <span className="phoneNumber">{SITE.phoneDisplay}</span>
                </a>

                <button className="seasonBtn seasonBtn--pill" type="button" onClick={toggleSeason}>
                  {season === "winter" ? "Winter" : "Summer"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div className="mobileMenuOverlay" hidden={!menuOpen} onClick={() => setMenuOpen(false)} />
      <aside className="mobileMenu" id="mobileMenu" hidden={!menuOpen} aria-label="Mobile menu">
        <div className="mobileMenuHeader">
          <div className="brandMini">
            <img src="/assets/logo.jpg" alt="Hannigan’s Property Maintenance logo" width={40} height={40} />
            <div>
              <div className="brandMiniTitle">Hannigan’s Property Maintenance</div>
              <div className="brandMiniSub">{SITE.town}</div>
            </div>
          </div>
          <button className="iconBtn" type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
            ✕
          </button>
        </div>

        <nav className="mobileNav">
          {nav.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`mobileNavLink ${active ? "active" : ""}`}
                aria-current={active ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
          <Link className="mobileNavLink" href="/privacy" onClick={() => setMenuOpen(false)}>
            Privacy
          </Link>
          <Link className="mobileNavLink" href="/terms" onClick={() => setMenuOpen(false)}>
            Terms
          </Link>
        </nav>

        <div className="mobileActions">
          <Link className="btn btn-primary" href="/contact#quote" onClick={() => setMenuOpen(false)}>
            Get a Free Quote
          </Link>
          <a className="btn btn-ghost" href={`tel:${SITE.phoneTel}`}>
            Call {SITE.phoneDisplay}
          </a>
          <a className="btn btn-ghost" href={SITE.facebook} target="_blank" rel="noopener noreferrer">
            Facebook
          </a>

          <div className="mobileSeasonRow">
            <span className="small">Season mode</span>
            <button className="seasonBtn seasonBtn--pill" type="button" onClick={toggleSeason}>
              {season === "winter" ? "Winter" : "Summer"}
            </button>
          </div>
        </div>

        <div className="mobileFinePrint">Fastest response: call or text. Serving {SITE.serviceAreaShort}</div>
      </aside>
    </>
  );
}
