import type { Metadata } from "next"
import Link from "next/link"
import { WORK } from "@/components/work-data"
import { WorkCard } from "@/components/work-card"
import { MaskHeading, Rise } from "@/components/mask-heading"
import { Breadcrumbs } from "@/components/structured-data"

const WA = "https://wa.me/923074494175?text=" +
  encodeURIComponent("Hi! I saw your work and would like to discuss a project.")

export const metadata: Metadata = {
  title: "Work",
  description: "Projects delivered by DevelopersTech. Flutter apps, taxi dispatch systems, guard monitoring platforms and AI products in production.",
  alternates: { canonical: "/portfolio" },
}

export default function PortfolioPage() {
  return (
    <main style={{ paddingTop: 74 }}>
      <section style={{ padding: "80px 0 60px" }}>
        <div className="wrap">
          <Rise><div className="eyebrow">Portfolio</div></Rise>
          <MaskHeading text="Every project here is live and in use." italic={4} tag="h1" className="h1" />
          <Rise delay={0.3}>
            <p className="lede" style={{ maxWidth: 520, marginTop: 22 }}>
              No concept pieces, no mockups. Real software running for real operators
              in the UK, UAE and beyond.
            </p>
          </Rise>
        </div>
      </section>
      <section style={{ paddingBottom: 70 }}>
        <div className="wrap">
          <div className="pf-grid">
            {WORK.map((w, i) => <WorkCard key={w.id} w={w} i={i} />)}
          </div>
        </div>
      </section>

      {/* What the work has in common */}
      <section className="section" style={{ background: "var(--paper2)" }}>
        <div className="wrap loc-grid">
          <div>
            <Rise><div className="eyebrow">The through line</div></Rise>
            <MaskHeading text="What this work has in common." italic={3} />
          </div>
          <div>
            <Rise delay={0.2}>
              <div style={{ fontSize: 16.5, lineHeight: 1.82, color: "var(--body)", display: "flex", flexDirection: "column", gap: 18 }}>
                <p>
                  Almost everything above is operational software. A dispatcher allocating a
                  job, a supervisor checking whether a patrol actually happened, an officer
                  pulling up a personnel record before a transfer decision. The people using
                  it are at work, usually in a hurry, often on a phone with poor signal.
                </p>
                <p>
                  That shapes how we build. Offline behaviour is designed rather than patched
                  in later, because a guard in a basement stairwell still has to log a
                  checkpoint. Records carry an audit trail, because somebody will eventually
                  be asked to account for them. Lists are searchable and paged, because a
                  record system earns its keep only when the right entry comes up in seconds.
                </p>
                <p>
                  The commercial consequence is that this software gets used for years rather
                  than months. Two of the clients here came back four times. That is the part
                  of a portfolio worth paying attention to: not what launched, but what is
                  still running.
                </p>
                <p>
                  Where a project has a case study, it is linked on the card. The live apps
                  are linked too, so you can open them and judge for yourself rather than
                  take our word for it.
                </p>
              </div>
            </Rise>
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
                <Link href="/services" className="btn mag" style={{ color: "var(--paper)", border: "1px solid rgba(251,250,248,.25)" }}>
                  What we build <span className="arrow">→</span>
                </Link>
              </div>
            </Rise>
          </div>
        </div>
      </section>

      <Breadcrumbs items={[{ name: "Work", path: "/portfolio" }]} />
    </main>
  )
}
