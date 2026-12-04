import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ContentCard from '@/components/streaming/ContentCard'
import { createClient } from '@supabase/supabase-js'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Shorts',
  description: 'Short films and reels from JR Films India.',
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
    { '@type': 'ListItem', position: 2, name: 'Shorts & Reels', item: 'https://www.jrfilmsindia.com/shorts' },
  ],
}

export default async function ShortsPage() {
  const { data } = await supabase
    .from('videos')
    .select('id, title, thumbnail_url, category, orientation, view_count, year, duration, created_at, series_name, episode_number, featured')
    .in('category', ['shorts', 'reels'])
    .or('visibility.eq.public,visibility.is.null')
    .order('created_at', { ascending: false })

  const videos = data || []

  const vertical  = videos.filter(v => v.orientation === 'vertical')
  const landscape = videos.filter(v => v.orientation !== 'vertical')

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    <main className="min-h-screen bg-[#0a0a0f] pb-mobile-nav">
      <Navbar />

      <div className="pt-20 pb-16">
        {/* Header */}
        <div className="px-4 md:px-10 pt-6 mb-8">
          <p className="text-label text-[#c9a84c] mb-2">Original Productions</p>
          <h1 className="text-white text-3xl md:text-5xl font-extrabold tracking-tight mb-3">Shorts &amp; Reels</h1>
          <p className="text-zinc-500 text-sm">
            {videos.length} title{videos.length !== 1 ? 's' : ''}
          </p>
        </div>

        {videos.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="space-y-10 px-4 md:px-10">
            {/* Vertical (9:16) — reels-style grid */}
            {vertical.length > 0 && (
              <section>
                <div className="flex items-baseline gap-2 mb-4">
                  <h2 className="text-white text-lg font-bold">Reels &amp; Vertical</h2>
                  <span className="text-zinc-600 text-sm">{vertical.length}</span>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-2.5">
                  {vertical.map((v, i) => (
                    <ContentCard key={v.id} video={v} variant="short" priority={i < 8} />
                  ))}
                </div>
              </section>
            )}

            {/* Landscape (16:9) — short films grid */}
            {landscape.length > 0 && (
              <section>
                <div className="flex items-baseline gap-2 mb-4">
                  <h2 className="text-white text-lg font-bold">Short Films</h2>
                  <span className="text-zinc-600 text-sm">{landscape.length}</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
                  {landscape.map((v, i) => (
                    <ContentCard key={v.id} video={v} variant="landscape" priority={i < 6} />
                  ))}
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
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h1.5C5.496 19.5 6 18.996 6 18.375m-3.75.125V6.375m0 0A1.125 1.125 0 013.375 5.25h17.25c.621 0 1.125.504 1.125 1.125M3.375 6.375h17.25M21 6.375v12M21 18.375c0 .621-.504 1.125-1.125 1.125h-1.5c-.621 0-1.125-.504-1.125-1.125M21 18.375V6.375" />
        </svg>
      </div>
      <p className="text-zinc-400 text-base font-medium">No shorts yet</p>
      <p className="text-zinc-600 text-sm mt-1">Check back soon</p>
    </div>
  )
}
