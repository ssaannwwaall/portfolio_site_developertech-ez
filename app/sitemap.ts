import type { MetadataRoute } from "next"
import { POSTS } from "@/content/posts"

const BASE = "https://developerstech.space"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const pages: Array<[string, number, "weekly" | "monthly"]> = [
    ["",                                    1.0, "weekly"],
    ["/services",                           0.9, "monthly"],
    ["/portfolio",                          0.9, "monthly"],
    ["/about",                              0.7, "monthly"],
    ["/contact",                            0.8, "monthly"],
    ["/flutter-app-development-uk",         0.9, "monthly"],
    ["/software-development-company-usa",   0.9, "monthly"],
    ["/mobile-app-development-dubai",       0.9, "monthly"],
    ["/software-development-malaysia",      0.9, "monthly"],
    ["/software-development-europe",        0.9, "monthly"],
    ["/taxi-dispatch-software",             0.8, "monthly"],
    ["/guard-monitoring-software",          0.8, "monthly"],
    ["/blog",                               0.8, "weekly"],
    ["/hire-flutter-developers",             0.9, "monthly"],
    ["/offshore-software-development-company", 0.9, "monthly"],
    ["/software-development-company-new-york", 0.8, "monthly"],
    ["/software-development-company-austin",  0.8, "monthly"],
    ["/software-development-company-chicago", 0.8, "monthly"],
    ["/software-development-company-miami",   0.8, "monthly"],
    ["/work/khuzdar-levies-force",            0.9, "monthly"],
    ["/work/jamgo-cee",                       0.8, "monthly"],
  ]
  const staticPages = pages.map(([path, priority, changeFrequency]) => ({
    url: `${BASE}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }))

  const posts = POSTS.map(post => ({
    url: `${BASE}/blog/${post.slug}`,
    lastModified: new Date(post.updated ?? post.published),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }))

  return [...staticPages, ...posts]
}
