import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1 },
    { path: "/google-maps-yorum-satin-al", priority: 0.9 },
    { path: "/tripadvisor-yorum-satin-al", priority: 0.9 },
    { path: "/hakkimizda", priority: 0.5 },
    { path: "/iletisim", priority: 0.5 },
    { path: "/gizlilik-politikasi", priority: 0.3 },
    { path: "/kullanim-sartlari", priority: 0.3 },
  ]

  const lastModified = new Date()

  return routes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified,
    changeFrequency: "weekly",
    priority: route.priority,
  }))
}
