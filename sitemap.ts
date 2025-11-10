import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'
  return [
    { url: `${base}/`, priority: 1.0 },
    { url: `${base}/club`, priority: 0.8 },
    { url: `${base}/blog`, priority: 0.7 },
    { url: `${base}/policy`, priority: 0.3 },
    { url: `${base}/privacy`, priority: 0.3 }
  ]
}
