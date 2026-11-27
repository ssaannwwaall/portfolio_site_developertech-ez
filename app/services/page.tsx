import type { Metadata } from "next"
import Link from "next/link"
import { SERVICES } from "@/components/work-data"
import { MaskHeading, Rise } from "@/components/mask-heading"
import { Breadcrumbs } from "@/components/structured-data"

export const metadata: Metadata = {
  title: "Software Development Services",
  description:
    "Flutter and native mobile, web platforms and SaaS, production AI, and industry systems for dispatch, monitoring and booking. Fixed scope and full code ownership.",
  keywords: [
    "Software Development Services",
    "Flutter App Development",
    "Custom Software Development",
    "SaaS Development",
    "AI Integration Services",
    "Enterprise Software Development",
  ],
  alternates: { canonical: "/services" },
}

const INTRO = [
  "We build four kinds of thing: mobile applications, web and enterprise platforms, AI that runs in production rather than in a demo, and the industry systems that sit underneath an operating business. Most engagements are some combination of the first three in service of the fourth.",
  "The work is not spread thin. A dispatch platform we built runs a UK taxi operator's daily business. A guard monitoring system is used by security firms across more than a thousand installs. A personnel platform holds the roster of a district levies force. That is the kind of software we are set up for: systems people depend on to get through a working day.",
  "If what you need sits outside that, we will tell you early rather than take the project and learn on your money.",
]

const PROCESS: Array<[string, string]> = [
  ["A call before an estimate", "Thirty minutes to understand what you are actually trying to do. We will say plainly whether we are the right team. Roughly a third of the time the honest answer is that a smaller piece of work, or a product you can buy, would serve you better."],
  ["A written scope", "What is being built, what is not, what it costs and roughly how long. In writing, before anybody starts. If the scope changes later, that is a conversation and a new number, not a surprise on an invoice."],
  ["Build in visible stages", "You see working software early and often rather than a demo at the end. Early is when changing direction is cheap, so that is when we want you looking at it."],
  ["Handover with the keys", "Repository, credentials, deployment, documentation. Full code ownership, no licensing on what we wrote for you, and no dependency on us to keep it running. Plenty of clients come back, but because they chose to."],
]

const FAQS: Array<[string, string]> = [
  ["What does a project typically cost?",
   "It depends almost entirely on scope, so any number before a conversation would be invented. What we can promise is a written figure before work starts, and that the figure does not move unless you change what you asked for. The fastest way to a real number is a short call describing the problem."],
  ["How long does a build take?",
   "A focused mobile app is usually measured in weeks, a platform with several user types and an admin side in months. The bigger variable is rarely engineering. It is how quickly decisions come back from your side, which is why we agree an overlap window at the start."],
  ["Do we own the code?",
   "Yes, entirely. Repository, deployment and credentials are handed over, and nothing we write for you is licensed back to you. You are free to take it to another team, and some clients eventually do."],
  ["Can you work with our existing codebase?",
   "Usually. We would read it first and tell you honestly whether it is worth building on. Sometimes the right advice is to inherit and improve, sometimes it is to rebuild, and we will say which we think it is before you commit to either."],
  ["Do you only build in Flutter?",
   "No. Flutter is where most of our mobile work lands because one codebase across platforms genuinely saves money, but it is not right for everything. We have shipped native, web and WordPress builds where those fitted the client better. The tool follows the job."],
  ["How do you handle timezones and communication?",
   "We set a daily overlap window with your working hours at the start, so questions get answered the same day rather than a day later. Most clients across the UK, Europe, the Gulf and the United States find the overlap is wider than they expected."],
  ["What happens after launch?",
   "Whatever you want to happen. Some clients take the code and run it themselves, some keep us on a support arrangement, and some come back for the next phase. None of those is assumed, and support is not bundled into the build price to make the number look bigger."],
]

const RELATED: Array<[string, string, string]> = [
  ["Hire Flutter developers", "/hire-flutter-developers", "What a dedicated Flutter engineer costs, and how they plug into your team."],
  ["Taxi dispatch software", "/taxi-dispatch-software", "Real time job allocation and driver tracking, running daily for a UK operator."],
  ["Guard monitoring software", "/guard-monitoring-software", "GPS verified checkpoints, incident reporting and client dashboards."],
  ["Offshore development, explained", "/offshore-software-development-company", "What an offshore team costs against hiring locally, and where it goes wrong."],
  ["Khuzdar Levies Force", "/work/khuzdar-levies-force", "A personnel platform built for a government force, from roster to discipline record."],
  ["Jamgo-Cee Learning", "/work/jamgo-cee", "A programme platform for an education organisation working across borders."],
]

const WA = "https://wa.me/923074494175?text=" +
  encodeURIComponent("Hi! I would like to discuss a project.")

export default function ServicesPage() {
  return (
    <>
      <main style={{ paddingTop: 74 }}>
        {/* Hero */}
        <section style={{ padding: "80px 0 60px" }}>
          <div className="wrap">
            <Rise><div className="eyebrow">Capabilities</div></Rise>
            <MaskHeading text="Full stack, from first sketch to production." italic={4} tag="h1" className="h1" />
            <Rise delay={0.3}>
              <p className="lede" style={{ maxWidth: 620, marginTop: 22 }}>
                Mobile, web, AI and the operational systems a business runs on. Built by a
                team whose software is already in daily commercial use.
              </p>
            </Rise>
          </div>
        </section>

        {/* What we do */}
        <section className="section" style={{ background: "var(--paper2)", paddingTop: 80 }}>
          <div className="wrap loc-grid">
            <div>
              <Rise><div className="eyebrow">What we do</div></Rise>
              <MaskHeading text="Four things, done properly." italic={2} />
            </div>
            <div>
              <Rise delay={0.2}>
                <div style={{ fontSize: 16.5, lineHeight: 1.82, color: "var(--body)", display: "flex", flexDirection: "column", gap: 18 }}>
                  {INTRO.map((p, i) => <p key={i}>{p}</p>)}
                </div>
              </Rise>
            </div>
          </div>
        </section>

        {/* Capability rows */}
        <section className="section">
          <div className="wrap">
            {SERVICES.map((s, i) => (
              <Rise key={s.n} delay={i * 0.08}>
                <div className="svc-row">
                  <div style={{ fontSize: 15, color: "var(--accent)", fontWeight: 500 }}>{s.n}</div>
                  <div>
                    <h2 style={{ fontSize: 27, fontWeight: 500, color: "var(--ink)", letterSpacing: "-.025em", marginBottom: 13 }}>{s.t}</h2>
                    <p style={{ fontSize: 16, lineHeight: 1.78, color: "var(--body)" }}>{s.d}</p>
                  </div>
                  <div>
                    {s.items.map(it => (
                      <div key={it} style={{ fontSize: 15, color: "var(--ink)", padding: "0 0 12px", marginBottom: 12, borderBottom: "1px solid var(--line)" }}>{it}</div>
                    ))}
                  </div>
                </div>
              </Rise>
            ))}
          </div>
        </section>

        {/* How a project runs */}
        <section className="section" style={{ background: "var(--paper2)" }}>
          <div className="wrap loc-grid">
            <div>
              <Rise><div className="eyebrow">How it runs</div></Rise>
              <MaskHeading text="What working with us looks like." italic={2} />
              <Rise delay={0.3}>
                <p className="lede" style={{ marginTop: 22 }}>
                  No surprises is the whole policy. Here is the shape of it before you ask.
                </p>
              </Rise>
            </div>
            <div>
              {PROCESS.map(([t, d], i) => (
                <Rise key={t} delay={i * 0.08}>
                  <div style={{ padding: "26px 0", borderBottom: "1px solid var(--line)" }}>
                    <h3 style={{ fontSize: 17, fontWeight: 500, color: "var(--ink)", marginBottom: 8 }}>{t}</h3>
                    <p style={{ fontSize: 15, lineHeight: 1.75, color: "var(--body)" }}>{d}</p>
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
              {RELATED.map(([label, href, why], i) => (
                <Rise key={href} delay={i * 0.06}>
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

        {/* FAQs */}
        <section className="section" style={{ background: "var(--paper2)" }}>
          <div className="wrap loc-faq">
            <div>
              <Rise><div className="eyebrow">Common questions</div></Rise>
              <MaskHeading text="What clients ask first." italic={2} />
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
                  <a href={WA} target="_blank" rel="noopener noreferrer" className="btn btn-light mag">
                    Book a consultation <span className="arrow">→</span>
                  </a>
                  <Link href="/portfolio" className="btn mag" style={{ color: "var(--paper)", border: "1px solid rgba(251,250,248,.25)" }}>
                    See the work <span className="arrow">→</span>
                  </Link>
                </div>
              </Rise>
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
      </main>
      <Breadcrumbs items={[{ name: "Services", path: "/services" }]} />
    </>
  )
}
