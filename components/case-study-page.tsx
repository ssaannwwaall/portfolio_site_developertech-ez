import Image from "next/image"
import Link from "next/link"
import type { CaseStudy } from "./case-study-data"
import { WORK } from "./work-data"
import { MaskHeading, Rise } from "./mask-heading"

const WA = "https://wa.me/923074494175?text="

export function CaseStudyPage({ c }: { c: CaseStudy }) {
  const w = WORK.find(x => x.id === c.workId)
  const msg = encodeURIComponent(`Hi! I saw the ${c.client} case study and would like to discuss something similar.`)

  return (
    <main style={{ paddingTop: 74 }}>
      {/* Hero */}
      <section style={{ padding: "80px 0 56px" }}>
        <div className="wrap">
          <Rise>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 26, fontSize: 13, color: "var(--light)" }}>
              <Link href="/portfolio" style={{ color: "var(--light)", textDecoration: "none" }}>Work</Link>
              <span>/</span>
              <span style={{ color: "var(--body)" }}>{c.client}</span>
            </div>
            <div className="eyebrow">{c.clientType}</div>
          </Rise>
          <MaskHeading text={c.h1} italic={c.h1Italic} tag="h1" className="h1" />
          <Rise delay={0.3}>
            <p className="lede" style={{ maxWidth: 620, marginTop: 22, marginBottom: 32 }}>{c.lede}</p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a href={`${WA}${msg}`} target="_blank" rel="noopener noreferrer" className="btn btn-solid mag">
                Discuss a similar project <span className="arrow">→</span>
              </a>
              {c.link && (
                <a href={c.link} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mag">
                  {c.ll} <span className="arrow">↗</span>
                </a>
              )}
            </div>
          </Rise>
        </div>
      </section>

      {/* Lead image. Deliberately not falling back to `shot`: this runs the
          full width of the page, so it is only worth showing where a shot of
          that resolution exists. */}
      {c.lead && (
        <section style={{ paddingBottom: 20 }}>
          <div className="wrap">
            <Rise>
              <div className="media" style={{ position: "relative", aspectRatio: "16/10" }}>
                <Image src={c.lead} alt={`${c.client} platform`} fill priority sizes="100vw" style={{ objectFit: "cover" }} />
              </div>
            </Rise>
          </div>
        </section>
      )}

      {/* Stats */}
      <section style={{ padding: "60px 0" }}>
        <div className="wrap">
          <div className="cs-stats">
            {c.stats.map(([v, l], i) => (
              <Rise key={l} delay={i * 0.08}>
                <div className="cs-stat">
                  <div className="cs-stat-v">{v}</div>
                  <div className="cs-stat-l">{l}</div>
                </div>
              </Rise>
            ))}
            {w && (
              <Rise delay={c.stats.length * 0.08}>
                <div className="cs-stat">
                  <div className="cs-stat-v" style={{ fontSize: 17, lineHeight: 1.5, letterSpacing: 0 }}>
                    {w.stack.join(", ")}
                  </div>
                  <div className="cs-stat-l">how it is built</div>
                </div>
              </Rise>
            )}
          </div>
        </div>
      </section>

      {/* The situation */}
      <section className="section" style={{ background: "var(--paper2)", paddingTop: 90 }}>
        <div className="wrap loc-grid">
          <div>
            <Rise><div className="eyebrow">The situation</div></Rise>
            <MaskHeading text="What the client was dealing with." />
          </div>
          <div>
            <Rise delay={0.2}>
              <div style={{ fontSize: 16.5, lineHeight: 1.82, color: "var(--body)", display: "flex", flexDirection: "column", gap: 18 }}>
                {c.challenge.map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </Rise>
          </div>
        </div>
      </section>

      {/* What we built */}
      <section className="section">
        <div className="wrap">
          <Rise><div className="eyebrow">What we built</div></Rise>
          <MaskHeading text="Inside the platform." italic={1} />
          <div style={{ marginTop: 48 }}>
            {c.modules.map(([t, d], i) => (
              <Rise key={t} delay={i * 0.05}>
                <div className="cs-mod">
                  <div className="cs-mod-n">{String(i + 1).padStart(2, "0")}</div>
                  <h3 className="cs-mod-t">{t}</h3>
                  <p className="cs-mod-d">{d}</p>
                </div>
              </Rise>
            ))}
          </div>
        </div>
      </section>

      {/* Screens */}
      {c.images && c.images.length > 0 && (
        <section className="section" style={{ background: "var(--paper2)" }}>
          <div className="wrap">
            <Rise><div className="eyebrow">Screens</div></Rise>
            <MaskHeading text="A closer look." italic={2} />
            <div className="cs-shots" style={{ marginTop: 46 }}>
              {c.images.map(([src, cap], i) => (
                <Rise key={src} delay={i * 0.07}>
                  <figure style={{ margin: 0 }}>
                    <div className="media" style={{ position: "relative", aspectRatio: "16/11" }}>
                      <Image src={src} alt={cap} fill sizes="(max-width:900px) 100vw, 46vw" style={{ objectFit: "cover" }} />
                    </div>
                    <figcaption style={{ fontSize: 13.5, lineHeight: 1.65, color: "var(--light)", marginTop: 13 }}>
                      {cap}
                    </figcaption>
                  </figure>
                </Rise>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Outcome */}
      <section className="section">
        <div className="wrap loc-grid">
          <div>
            <Rise><div className="eyebrow">Where it landed</div></Rise>
            <MaskHeading text="The result." italic={1} />
          </div>
          <div>
            <Rise delay={0.2}>
              <div style={{ fontSize: 16.5, lineHeight: 1.82, color: "var(--body)", display: "flex", flexDirection: "column", gap: 18 }}>
                {c.outcome.map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </Rise>
          </div>
        </div>
      </section>

      {/* Related */}
      {c.related && c.related.length > 0 && (
        <section className="section">
          <div className="wrap">
            <Rise><div className="eyebrow">Related</div></Rise>
            <MaskHeading text="Where to look next." italic={2} />
            <div className="rel-grid" style={{ marginTop: 44 }}>
              {c.related.map(([label, href, why], i) => (
                <Rise key={href} delay={i * 0.07}>
                  <Link href={href} className="rel-card">
                    <span className="rel-t">{label}</span>
                    <span className="rel-d">{why}</span>
                    <span className="rel-a">Read on <span className="arrow">→</span></span>
                  </Link>
                </Rise>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      <section className="section" style={{ background: "var(--paper2)" }}>
        <div className="wrap loc-faq">
          <div>
            <Rise><div className="eyebrow">Common questions</div></Rise>
            <MaskHeading text="What clients ask about this one." />
          </div>
          <div>
            {c.faqs.map(([q, a], i) => (
              <Rise key={q} delay={i * 0.06}>
                <div style={{ padding: "26px 0", borderBottom: "1px solid var(--line)" }}>
                  <h3 style={{ fontSize: 17, fontWeight: 500, color: "var(--ink)", marginBottom: 10, letterSpacing: "-.01em" }}>{q}</h3>
                  <p style={{ fontSize: 15, lineHeight: 1.78, color: "var(--body)" }}>{a}</p>
                </div>
              </Rise>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ background: "var(--ink)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -180, right: -120, width: 520, height: 520, borderRadius: "50%", background: "radial-gradient(circle,rgba(111,160,188,.15),transparent 70%)" }} />
        <div className="wrap" style={{ position: "relative" }}>
          <div style={{ maxWidth: 660 }}>
            <Rise><div className="eyebrow eyebrow-dark">Next step</div></Rise>
            <MaskHeading text="Tell us what you need built." tag="h2" className="h1" style={{ color: "var(--paper)" }} />
            <Rise delay={0.3}>
              <p style={{ fontSize: 17.5, lineHeight: 1.75, color: "rgba(251,250,248,.66)", margin: "24px 0 36px" }}>
                Thirty minutes, no pitch. We will tell you honestly whether we are the right
                team, what it will realistically take, and what it should cost.
              </p>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
                <a href={`${WA}${msg}`} target="_blank" rel="noopener noreferrer" className="btn btn-light mag">
                  Book a consultation <span className="arrow">→</span>
                </a>
                <Link href="/portfolio" className="btn mag" style={{ color: "var(--paper)", border: "1px solid rgba(251,250,248,.25)" }}>
                  See more work <span className="arrow">→</span>
                </Link>
              </div>
            </Rise>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: c.faqs.map(([q, a]) => ({
          "@type": "Question", name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      }) }} />
    </main>
  )
}
