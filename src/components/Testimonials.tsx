const QUOTES = [
  {
    quote: "Reliable, responsive, and the property always looks clean. Exactly what we needed for our seasonal home.",
    name: "Homeowner • York, ME",
  },
  {
    quote: "Great communication and the finish is noticeably better than previous crews. Trim/edge/blow-off every time.",
    name: "Local Resident • York Beach",
  },
  {
    quote: "Fast snow clearing and dependable scheduling. I don’t have to worry when I’m not in town.",
    name: "Seasonal Owner • Cape Neddick",
  },
];

export default function Testimonials() {
  return (
    <section className="section">
      <div className="container">
        <div className="sectionHead">
          <h2>Trusted by local homeowners</h2>
          <p>Short, real feedback builds confidence. We can swap these for real client quotes anytime.</p>
        </div>

        <div className="gridQuotes">
          {QUOTES.map((q) => (
            <figure key={q.name} className="quoteCard">
              <blockquote>“{q.quote}”</blockquote>
              <figcaption>— {q.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
