import { CLIENTS } from "./work-data"
import { MaskHeading, Rise } from "./mask-heading"

const FIVERR = "https://www.fiverr.com/sanwalkhan842"

/* The map renders a client's words only once a marker is clicked, so the
   quotes were never in the served HTML: invisible to search engines, and to
   every visitor who did not think to click. This section carries the same
   words unconditionally. No review structured data on purpose, because Google
   treats reviews an entity hosts about itself as self serving and ineligible,
   whether or not they are shown on the page. */
export function ClientQuotes() {
  const quotes = CLIENTS.filter(c => !("hq" in c && c.hq))

  return (
    <section className="section">
      <div className="wrap">
        <Rise><div className="eyebrow">Client feedback</div></Rise>
        <MaskHeading text="In their words." italic={2} />
        <Rise delay={0.3}>
          <p className="lede" style={{ maxWidth: 560, marginTop: 20 }}>
            Taken from completed engagements across the UK, the United States,
            the Gulf and Europe.{" "}
            <a href={FIVERR} target="_blank" rel="noopener noreferrer"
               style={{ color: "var(--accent)", textDecoration: "none", borderBottom: "1px solid currentColor" }}>
              The Fiverr profile
            </a>{" "}
            carries the verified ones.
          </p>
        </Rise>

        <div className="quote-grid" style={{ marginTop: 52 }}>
          {quotes.map((c, i) => (
            <Rise key={c.id} delay={i * 0.06}>
              <figure className="quote-card">
                <blockquote className="quote-text">{c.review}</blockquote>
                <figcaption className="quote-meta">
                  <span className="quote-name">{c.name}</span>
                  <span className="quote-role">{c.role}, {c.city}</span>
                  <span className="quote-tags">
                    <span className="quote-proj">{c.project}</span>
                    {"fiverr" in c && c.fiverr && (
                      <a href={FIVERR} target="_blank" rel="noopener noreferrer" className="quote-verified">
                        Verified on Fiverr ↗
                      </a>
                    )}
                  </span>
                </figcaption>
              </figure>
            </Rise>
          ))}
        </div>
      </div>
    </section>
  )
}
