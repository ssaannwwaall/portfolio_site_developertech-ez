import type { Metadata } from "next"
import { CaseStudyPage } from "@/components/case-study-page"
import { getCaseStudy } from "@/components/case-study-data"
import { Breadcrumbs } from "@/components/structured-data"

const c = getCaseStudy("khuzdar-levies-force")!

export const metadata: Metadata = {
  title: c.meta.title,
  description: c.meta.description,
  keywords: c.meta.keywords,
  alternates: { canonical: "/work/khuzdar-levies-force" },
  openGraph: {
    title: `${c.meta.title} | DevelopersTech`,
    description: c.summary,
    url: "/work/khuzdar-levies-force",
  },
}

export default function Page() {
  return (
    <>
      <CaseStudyPage c={c} />
      <Breadcrumbs items={[{ name: "Work", path: "/portfolio" }, { name: c.client, path: "/work/khuzdar-levies-force" }]} />
    </>
  )
}
