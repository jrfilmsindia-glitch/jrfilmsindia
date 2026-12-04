import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ContentCard from '@/components/streaming/ContentCard'
import ContentRail from '@/components/streaming/ContentRail'
import { createClient } from '@supabase/supabase-js'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Series',
  description: 'Web series and episodic content from JR Films India.',
}

export const revalidate = 60

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL as string,
  process.env.SUPABASE_SECRET_KEY as string
)

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.jrfilmsindia.com' },
    { '@type': 'ListItem', position: 2, name: 'Series', item: 'https://www.jrfilmsindia.com/series' },
  ],
}

export default async function SeriesPage() {
  const { data } = await supabase
    .from('videos')
    .select('id, title, thumbnail_url, category, orientation, view_count, year, duration, created_at, series_name, episode_number, featured')
    .eq('category', 'series')
    .or('visibility.eq.public,visibility.is.null')
    .order('episode_number', { ascending: true })

  const videos = data || []

  // Group by series_name
  const groups = new Map<string, typeof videos>()
  const ungrouped: typeof videos = []

  for (const v of videos) {
    if (v.series_name) {
      if (!groups.has(v.series_name)) groups.set(v.series_name, [])
      groups.get(v.series_name)!.push(v)
    } else {
      ungrouped.push(v)
    }
  }

  const seriesNames = Array.from(groups.keys())
  const totalSeries = seriesNames.length + (ungrouped.length > 0 ? 1 : 0)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    <main className="min-h-screen bg-[#0a0a0f] pb-mobile-nav">
      <Navbar />

      <div className="pt-20 pb-16">
        {/* Header */}
        <div className="px-4 md:px-10 pt-6 mb-8">
          <p className="text-label text-[#c9a84c] mb-2">Original Productions</p>
          <h1 className="text-white text-3xl md:text-5xl font-extrabold tracking-tight mb-3">Series</h1>
          <p className="text-zinc-500 text-sm">
            {totalSeries} series · {videos.length} episode{videos.length !== 1 ? 's' : ''}
          </p>
        </div>

        {videos.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="space-y-12">
            {seriesNames.map((name) => {
              const episodes = groups.get(name)!
              const isVertical = episodes[0]?.orientation === 'vertical'
              const variant = isVertical ? 'short' : 'landscape'

              return (
                <section key={name}>
                  {/* Series header */}
                  <div className="px-4 md:px-10 mb-4">
                    <div className="flex items-baseline gap-3">
                      <h2 className="text-white text-xl md:text-2xl font-bold">{name}</h2>
                      <span className="text-zinc-600 text-sm">
                        {episodes.length} Episode{episodes.length !== 1 ? 's' : ''}
                      </span>
                    </div>
                  </div>

                  {/* Episodes rail */}
                  <ContentRail
                    videos={episodes.map(ep => ({
                      ...ep,
                      // Keep individual episode title, not series name
                    }))}
                    variant={variant}
                  />
                </section>
              )
            })}

            {/* Ungrouped episodes */}
            {ungrouped.length > 0 && (
              <section>
                <div className="px-4 md:px-10 mb-4">
                  <h2 className="text-white text-xl font-bold">Standalone Episodes</h2>
                </div>
                <div className="px-4 md:px-10">
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                    {ungrouped.map((v) => (
                      <ContentCard key={v.id} video={v} variant="landscape" />
                    ))}
                  </div>
                </div>
              </section>
            )}
          </div>
        )}
      </div>

      <Footer />
    </main>
    </>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-32 text-center px-4">
      <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8 text-zinc-600">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 20.25h12m-7.5-3v3m3-3v3m-10.125-3h17.25c.621 0 1.125-.504 1.125-1.125V4.875c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125z" />
        </svg>
      </div>
      <p className="text-zinc-400 text-base font-medium">No series yet</p>
      <p className="text-zinc-600 text-sm mt-1">Check back soon</p>
    </div>
  )
}
