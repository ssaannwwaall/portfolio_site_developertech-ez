"use client"
import Image from "next/image"
import Link from "next/link"
import { CASE_STUDIES, type CaseStudy } from "./case-study-data"
import { TypePanel } from "./type-panel"
import { WORK } from "./work-data"
import { MaskHeading, Rise } from "./mask-heading"
import { useParallax, useReveal } from "@/hooks/use-reveal"

function FlagshipRow({ c, i }: { c: CaseStudy; i: number }) {
  const rise = useReveal<HTMLDivElement>(0.1)
  const par = useParallax<HTMLDivElement>(14)
  const w = WORK.find(x => x.id === c.workId)
  const tone = w?.tone ?? "#0E1B26"

  return (
    <div ref={rise} className="rise flag-row" style={{ transitionDelay: `${i * 0.1}s` }}>
      <Link href={`/work/${c.slug}`} className="flag-media-link" aria-label={`Read the ${c.client} case study`}>
        <div ref={par} data-view className={`media flag-media${c.shot ? "" : " is-panel"}`}>
          {c.shot ? (
            /* Parallax scales its child by 1.1, which is fine for a photo. */
            <div data-parallax style={{ position: "absolute", inset: 0, willChange: "transform" }}>
              <Image src={c.shot} alt={`${c.client} platform`} fill sizes="(max-width:980px) 100vw, 56vw" style={{ objectFit: "cover" }} />
            </div>
          ) : (
            /* Panels sit outside the parallax wrapper: that 1.1 scale would push
               their text past the padding and clip it at the edges. */
            <TypePanel label={c.panel?.label} chips={c.panel?.chips ?? c.highlights} tone={tone} />
          )}
        </div>
      </Link>

      <div className="flag-body">
        <div className="flag-tag">{c.clientType}</div>
        <h3 className="flag-title">{c.client}</h3>
        <p className="flag-sum">{c.summary}</p>

        <div className="flag-stats">
          {c.stats.map(([v, l]) => (
            <div key={l}>
              <div className="flag-stat-v">{v}</div>
              <div className="flag-stat-l">{l}</div>
            </div>
          ))}
        </div>

        <div className="flag-links">
          <Link href={`/work/${c.slug}`} className="btn btn-solid mag">
            Read the case study <span className="arrow">→</span>
          </Link>
          {c.link && (
            <a href={c.link} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mag">
              {c.ll} <span className="arrow">↗</span>
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export function FeaturedWork() {
  return (
    <section className="section" style={{ background: "var(--paper2)" }}>
      <div className="wrap">
        <Rise><div className="eyebrow">Flagship work</div></Rise>
        <MaskHeading text="Trusted with records that matter." italic={3} />
        <Rise delay={0.3}>
          <p className="lede" style={{ maxWidth: 580, marginTop: 20 }}>
            A government force and an international education organisation. Two clients who
            could not afford to pick the wrong engineering team.
          </p>
        </Rise>

        <div style={{ marginTop: 64, display: "flex", flexDirection: "column", gap: 72 }}>
          {CASE_STUDIES.map((c, i) => <FlagshipRow key={c.slug} c={c} i={i} />)}
        </div>
      </div>
    </section>
  )
}
