import { createClient } from '@supabase/supabase-js'
import type { MetadataRoute } from 'next'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SECRET_KEY!
)

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { data: videos } = await supabase
    .from('videos')
    .select('id, created_at')
    .or('visibility.eq.public,visibility.is.null')

  const base = 'https://www.jrfilmsindia.com'
  const now  = new Date()

  const staticPages: MetadataRoute.Sitemap = [
    { url: base,                                lastModified: now, changeFrequency: 'daily',   priority: 1.0 },
    { url: `${base}/brand-collaborations`,      lastModified: now, changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${base}/our-work`,                  lastModified: now, changeFrequency: 'daily',   priority: 0.9 },
    { url: `${base}/services`,                  lastModified: now, changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${base}/explore`,                   lastModified: now, changeFrequency: 'daily',   priority: 0.9 },
    { url: `${base}/start-a-project`,           lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/films`,                     lastModified: now, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${base}/series`,                    lastModified: now, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${base}/shorts`,                    lastModified: now, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${base}/music`,                     lastModified: now, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${base}/about`,                     lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/team`,                      lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/contact`,                   lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/search`,                    lastModified: now, changeFrequency: 'never',   priority: 0.5 },
    { url: `${base}/privacy-policy`,            lastModified: now, changeFrequency: 'yearly',  priority: 0.2 },
    { url: `${base}/terms-of-use`,              lastModified: now, changeFrequency: 'yearly',  priority: 0.2 },
  ]

  const videoPages: MetadataRoute.Sitemap = (videos || []).map((v) => ({
    url: `${base}/watch/${v.id}`,
    lastModified: new Date(v.created_at),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  return [...staticPages, ...videoPages]
}
