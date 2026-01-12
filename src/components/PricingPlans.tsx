import Link from "next/link";

const PLANS = [
  {
    name: "Essential",
    desc: "Simple, reliable upkeep.",
    bullets: ["Routine mowing", "Trim + edge", "Blow-off hardscapes", "Text updates available"],
  },
  {
    name: "Standard",
    desc: "Most popular for consistent curb appeal.",
    bullets: ["Everything in Essential", "Seasonal touch-ups", "Priority scheduling", "Great for rentals"],
    featured: true,
  },
  {
    name: "Premium",
    desc: "Seasonal-home ready service plan.",
    bullets: ["Everything in Standard", "Spring/Fall cleanup options", "Storm cleanup priority", "Best for second homes"],
  },
];

export default function PricingPlans() {
  return (
    <section className="section">
      <div className="container">
        <div className="sectionHead">
          <h2>Simple seasonal plans</h2>
          <p>We’ll recommend the right plan based on your property, schedule, and goals.</p>
        </div>

        <div className="gridPlans">
          {PLANS.map((p) => (
            <div key={p.name} className={`plan ${p.featured ? "planFeatured" : ""}`}>
              <div className="planTop">
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
              </div>
              <ul className="planList">
                {p.bullets.map((b) => (
                  <li key={b}>✓ {b}</li>
                ))}
              </ul>
              <div className="planCta">
                <Link className={`btn ${p.featured ? "btn-primary" : "btn-soft"}`} href="/contact#quote">
                  Request a Quote
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
