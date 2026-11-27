/**
 * Stands in for a screenshot on projects where we do not hold a real one.
 * Honest by design: it shows what the project is rather than borrowing
 * an unrelated stock image.
 */
export function TypePanel({
  label, title, chips, tone,
}: { label?: string; title?: string; chips: string[]; tone: string }) {
  return (
    /* Sized by flow, not pinned to the box: where the container keeps a fixed
       aspect ratio the panel fills it, and where it does not (narrow screens)
       the panel grows to its content instead of clipping the last chips. */
    <div style={{
      position: "relative", width: "100%", minHeight: "100%", boxSizing: "border-box",
      background: tone,
      display: "flex", flexDirection: "column", justifyContent: "center",
      padding: "clamp(26px,4vw,54px)",
    }}>
      {label && (
        <div style={{ fontSize: 11, letterSpacing: ".15em", textTransform: "uppercase", color: "rgba(251,250,248,.5)", marginBottom: 14 }}>
          {label}
        </div>
      )}
      {title && (
        <div style={{ fontSize: "clamp(25px,3.2vw,44px)", lineHeight: 1.1, letterSpacing: "-.035em", fontWeight: 500, color: "var(--paper)", marginBottom: 22 }}>
          {title}
        </div>
      )}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, maxWidth: 620 }}>
        {chips.map(c => (
          <span key={c} style={{ fontSize: 12, color: "rgba(251,250,248,.72)", border: "1px solid rgba(251,250,248,.2)", padding: "6px 12px", borderRadius: 2 }}>
            {c}
          </span>
        ))}
      </div>
    </div>
  )
}
