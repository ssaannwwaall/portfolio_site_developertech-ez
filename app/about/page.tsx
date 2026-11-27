import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { MaskHeading, Rise } from "@/components/mask-heading"
import { Breadcrumbs } from "@/components/structured-data"

export const metadata: Metadata = {
  title: "About DevelopersTech",
  description:
    "An engineering studio shipping Flutter apps, AI platforms and enterprise systems since 2023, for clients across the UK, the United States, the Gulf and Europe.",
  alternates: { canonical: "/about" },
}

const SKILLS = [
  ["Flutter and Dart", "Our primary mobile stack"],
  ["Java and Spring Boot", "Backend systems and APIs"],
  ["OpenAI and Claude", "Production AI integration"],
  ["Real time systems", "GPS, dispatch, WebSockets"],
]

const RECORD: Array<[string, string, string]> = [
  ["1,000+", "installs", "A guard monitoring platform in use by security firms, with GPS verified checkpoints and incident reporting."],
  ["2", "countries, one dispatch platform", "A taxi dispatch system running daily commercial operations for operators in the UK and the UAE."],
  ["4", "projects, one client", "A US client who came back three more times after the first engagement. A German client did the same."],
  ["2023", "and still shipping", "Founded as a studio, not an agency. The people who scope your work are the people who build it."],
]

const PRINCIPLES: Array<[string, string]> = [
  ["We say no to work we should not take",
   "Roughly a third of enquiries end with us pointing somebody at a cheaper product or a smaller piece of work. A project we are wrong for costs us more in the long run than the fee is worth."],
  ["Estimates are written before anyone starts",
   "Scope, cost and rough timeline, in writing. If the scope changes later that is a conversation and a new number, never a surprise added to an invoice."],
  ["You own everything",
   "Repository, deployment, credentials and documentation are handed over at the end. Nothing we write for you is licensed back to you, and you are free to take it to another team."],
  ["We build for the day after launch",
   "Software that demos well and software that survives a year of real operators are different things. We learned the difference building systems that people depend on to get through a shift."],
]

const FAQS: Array<[string, string]> = [
  ["How big is the team?",
   "Small and deliberately so. You deal with the engineers doing the work rather than an account manager relaying messages to a team you never meet. Where a project needs a specialism we do not hold, we say so rather than improvising."],
  ["How long have you been doing this?",
   "The studio has been running since 2023, on top of five years of engineering before that in Flutter, Android, Java backends and real time systems. The dispatch and monitoring platforms we point to were built in that earlier period and are still running."],
  ["Where are your clients?",
   "The UK has been our longest running market, alongside the United States, the UAE, Europe and Malaysia. Most engagements are remote, with a daily overlap window agreed at the start so questions do not wait a full day for an answer."],
  ["What kind of work do you turn down?",
   "Anything where we would be learning the domain on your budget, and anything where the brief suggests the real problem is not a software problem. We would rather lose the project than take it and discover that halfway through."],
  ["Can we talk to a past client?",
   "Where the client agrees, yes. Several of the quotes on this site come from verified Fiverr engagements you can check independently, and the live systems we reference are linked from the work pages."],
]

export default function AboutPage() {
  return (
    <main style={{ paddingTop: 74 }}>
      <section style={{ padding: "80px 0 60px" }}>
        <div className="wrap">
          <Rise><div className="eyebrow">About</div></Rise>
          <MaskHeading text="A small studio that builds like a big one." italic={4} tag="h1" className="h1" />
          <Rise delay={0.3}>
            <p className="lede" style={{ maxWidth: 540, marginTop: 22 }}>
              A focused engineering team serving clients across the UK, UAE, Europe
              and the United States since 2023.
            </p>
          </Rise>
        </div>
      </section>

      <section style={{ paddingBottom: 60 }}>
        <div className="wrap">
          <Rise delay={0.1}>
            <div data-view className="media" style={{ position: "relative", height: 420, borderRadius: 3 }}>
              <Image src="/softpatrol-tracking.webp" alt="Softpatrol live tracking" fill sizes="100vw" style={{ objectFit: "cover" }} />
            </div>
          </Rise>
        </div>
      </section>

      <section style={{ padding: "56px 0 110px" }}>
        <div className="wrap about-page-grid">
          <Rise>
            <div style={{ position: "sticky", top: 130 }}>
              <Image src="/images/company-logo.png" alt="" width={44} height={44} style={{ objectFit: "contain", marginBottom: 16 }} />
              <div style={{ fontSize: 18, fontWeight: 500, color: "var(--ink)", marginBottom: 4 }}>Sanwal Khan</div>
              <div style={{ fontSize: 14, color: "var(--body)", marginBottom: 22 }}>Managing Director and Co-Founder</div>
              <a href="https://linkedin.com/in/sanwal-khan-3b4019213" target="_blank" rel="noopener noreferrer"
                style={{ fontSize: 13.5, color: "var(--accent)", textDecoration: "none", borderBottom: "1px solid var(--line)", paddingBottom: 3 }}>
                LinkedIn profile ↗
              </a>
            </div>
          </Rise>
          <Rise delay={0.1}>
            <div style={{ fontSize: 17, lineHeight: 1.85, color: "var(--body)", display: "flex", flexDirection: "column", gap: 20 }}>
              <p style={{ fontSize: 21, color: "var(--ink)", lineHeight: 1.65 }}>
                We started where good engineering starts: Java desktop applications and socket
                based systems. Architecture before frameworks.
              </p>
              <p>That foundation carried into Android, then into Flutter, where our team now ships
              cross platform applications for Android, iOS, desktop and web from a single codebase,
              at a level that holds up in production.</p>
              <p>Our most formative years were spent building enterprise software for a UK client:
              taxi dispatch systems and guard monitoring platforms used commercially every day.
              That work taught us the difference between software that demos well and software that
              survives contact with real operators.</p>
              <p>DevelopersTech exists to bring that standard to founders, small teams and growing
              businesses who need engineering they can trust.</p>
              <div className="skill-grid">
                {SKILLS.map(([t, d]) => (
                  <div key={t}>
                    <div style={{ fontSize: 15, color: "var(--ink)", fontWeight: 500, marginBottom: 5 }}>{t}</div>
                    <div style={{ fontSize: 13.5, color: "var(--body)" }}>{d}</div>
                  </div>
                ))}
              </div>
            </div>
          </Rise>
        </div>
      </section>

      {/* Track record */}
      <section className="section" style={{ background: "var(--paper2)", paddingTop: 80 }}>
        <div className="wrap">
          <Rise><div className="eyebrow">Track record</div></Rise>
          <MaskHeading text="What is actually running." italic={2} />
          <Rise delay={0.3}>
            <p className="lede" style={{ maxWidth: 560, marginTop: 20 }}>
              Not a capability list. These are systems in daily commercial use,
              and you can go and look at most of them.
            </p>
          </Rise>
          <div className="rec-grid" style={{ marginTop: 50 }}>
            {RECORD.map(([v, l, d], i) => (
              <Rise key={l} delay={i * 0.07}>
                <div className="rec-card">
                  <div className="rec-v">{v}</div>
                  <div className="rec-l">{l}</div>
                  <p className="rec-d">{d}</p>
                </div>
              </Rise>
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="section">
        <div className="wrap loc-grid">
          <div>
            <Rise><div className="eyebrow">How we work</div></Rise>
            <MaskHeading text="Four things we hold to." italic={3} />
          </div>
          <div>
            {PRINCIPLES.map(([t, d], i) => (
              <Rise key={t} delay={i * 0.08}>
                <div style={{ padding: "26px 0", borderBottom: "1px solid var(--line)" }}>
                  <h2 style={{ fontSize: 18, fontWeight: 500, color: "var(--ink)", marginBottom: 9, letterSpacing: "-.015em" }}>{t}</h2>
                  <p style={{ fontSize: 15.5, lineHeight: 1.78, color: "var(--body)" }}>{d}</p>
                </div>
              </Rise>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section" style={{ background: "var(--paper2)" }}>
        <div className="wrap loc-faq">
          <div>
            <Rise><div className="eyebrow">Common questions</div></Rise>
            <MaskHeading text="Before you get in touch." italic={2} />
          </div>
          <div>
            {FAQS.map(([q, a], i) => (
              <Rise key={q} delay={i * 0.05}>
                <div style={{ padding: "26px 0", borderBottom: "1px solid var(--line)" }}>
                  <h3 style={{ fontSize: 17, fontWeight: 500, color: "var(--ink)", marginBottom: 10, letterSpacing: "-.01em" }}>{q}</h3>
                  <p style={{ fontSize: 15, lineHeight: 1.78, color: "var(--body)" }}>{a}</p>
                </div>
              </Rise>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="section">
        <div className="wrap">
          <Rise><div className="eyebrow">Related</div></Rise>
          <MaskHeading text="Where to look next." italic={2} />
          <div className="rel-grid" style={{ marginTop: 44 }}>
            {[
              ["What we build", "/services", "Mobile, web, AI and the operational systems a business runs on."],
              ["Khuzdar Levies Force", "/work/khuzdar-levies-force", "A personnel platform built for a government force, from roster to discipline record."],
              ["The full portfolio", "/portfolio", "Every project, with the live apps you can open and check yourself."],
            ].map(([label, href, why], i) => (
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

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQS.map(([q, a]) => ({
          "@type": "Question", name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      }) }} />
      <Breadcrumbs items={[{ name: "About", path: "/about" }]} />
    </main>
  )
}
