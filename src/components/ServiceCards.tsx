import Link from "next/link";

const SERVICES = [
  { title: "Lawn Care", desc: "Consistent mowing, trimming, edging, and a clean finish every visit." },
  { title: "Fall Cleanups", desc: "Full leaf removal, debris cleanup, and winter-ready prep." },
  { title: "Seasonal Maintenance", desc: "Spring cleanup, beds, mulching, weeding, and tidy-ups." },
  { title: "Snow Removal", desc: "Driveways & small lots — dependable clearing when it matters." },
  { title: "Storm Cleanup", desc: "Branches, debris, and quick curb-appeal recovery." },
  { title: "One-Time Jobs", desc: "Cleanups & resets for listings, rentals, and seasonal openings." },
];

export default function ServiceCards() {
  return (
    <section className="section">
      <div className="container">
        <div className="sectionHead">
          <h2>Services built for the Maine seasons</h2>
          <p>Focused on lawn care, leaf removal, seasonal maintenance, and snow removal in York and nearby coastal communities.</p>
        </div>

        <div className="gridCards">
          {SERVICES.map((s) => (
            <div key={s.title} className="card cardHover">
              <div className="cardBody">
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
              <div className="cardFoot">
                <Link className="link" href="/services">
                  See details →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
