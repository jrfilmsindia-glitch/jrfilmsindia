import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import StreamingHero from '@/components/streaming/StreamingHero'
import ContentRail from '@/components/streaming/ContentRail'
import RecentlyWatched from '@/components/RecentlyWatched'
import { createClient } from '@supabase/supabase-js'
import Link from 'next/link'
import type { VideoItem } from '@/components/streaming/ContentCard'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL as string,
  process.env.SUPABASE_SECRET_KEY as string
)

export const revalidate = 60

function byCategory(videos: VideoItem[], cat: string) {
  return videos.filter(v => v.category === cat)
}

function latest(videos: VideoItem[], n = 12) {
  return [...videos].sort((a, b) =>
    new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime()
  ).slice(0, n)
}

/**
 * For the Series rail on the homepage: show one representative card per series.
 * Uses the latest episode as the series thumbnail.
 * For ungrouped series episodes, includes them individually.
 */
function deduplicateSeries(seriesVideos: VideoItem[]): VideoItem[] {
  const seen = new Map<string, VideoItem>()
  const standalone: VideoItem[] = []

  for (const v of seriesVideos) {
    if (v.series_name) {
      // Keep only the first (latest) episode per series as the representative card
      if (!seen.has(v.series_name)) {
        // Use series_name as the display title, keep thumbnail of first episode
        seen.set(v.series_name, {
          ...v,
          title: v.series_name,  // Show series name, not episode name
        })
      }
    } else {
      standalone.push(v)
    }
  }

  return [...Array.from(seen.values()), ...standalone]
}

export default async function HomePage() {
  const { data: rawVideos } = await supabase
    .from('videos')
    .select('*')
    .or('visibility.eq.public,visibility.is.null')
    .order('created_at', { ascending: false })

  const videos: VideoItem[] = rawVideos || []

  // Hero: featured videos (admin-marked), fallback to latest 3
  const featuredVideos = videos.filter(v => v.featured).slice(0, 5)
  const heroVideos = featuredVideos.length > 0 ? featuredVideos : videos.slice(0, 3)

  // Category buckets
  const films    = byCategory(videos, 'films')
  const seriesAll = byCategory(videos, 'series')

  // Separate series by orientation, then deduplicate each group
  const seriesLandscape = deduplicateSeries(seriesAll.filter(v => v.orientation !== 'vertical'))
  const seriesVertical  = deduplicateSeries(seriesAll.filter(v => v.orientation === 'vertical'))

  // Separate shorts/reels by orientation
  const shortsAll     = [...byCategory(videos, 'shorts'), ...byCategory(videos, 'reels')]
  const shortsVertical   = shortsAll.filter(v => v.orientation === 'vertical')
  const shortsLandscape  = shortsAll.filter(v => v.orientation !== 'vertical')

  const music  = byCategory(videos, 'songs')

  // Trending: top by view_count (landscape only for visual consistency)
  const trending = [...videos]
    .filter(v => v.orientation !== 'vertical')
    .sort((a, b) => (b.view_count || 0) - (a.view_count || 0))
    .slice(0, 12)

  // Latest releases — landscape only
  const latestAll = latest(videos.filter(v => v.orientation !== 'vertical'), 12)

  return (
    <main className="min-h-screen bg-[#0a0a0f] pb-mobile-nav">
      <Navbar />

      {/* ── Hero ── */}
      <StreamingHero videos={heroVideos} />

      {/* ── Content rows ── */}
      <div className="py-4 md:py-6 space-y-1">

        {/* Continue Watching — client-side localStorage */}
        <RecentlyWatched />

        {/* Trending Now */}
        {trending.length > 0 && (
          <ContentRail
            title="Trending Now"
            videos={trending}
            seeAllHref="/explore"
            variant="landscape"
          />
        )}

        {/* Films — landscape only */}
        {films.length > 0 && (
          <ContentRail
            title="Films"
            subtitle="Original short films & feature productions"
            videos={films}
            seeAllHref="/films"
            variant="landscape"
          />
        )}

        {/* Series — landscape */}
        {seriesLandscape.length > 0 && (
          <ContentRail
            title="Series"
            subtitle="Multi-episode storytelling"
            videos={seriesLandscape}
            seeAllHref="/series"
            variant="landscape"
          />
        )}

        {/* Series — vertical */}
        {seriesVertical.length > 0 && (
          <ContentRail
            title="Vertical Series"
            videos={seriesVertical}
            seeAllHref="/series"
            variant="short"
          />
        )}

        {/* Shorts & Reels — vertical */}
        {shortsVertical.length > 0 && (
          <ContentRail
            title="Shorts & Reels"
            subtitle="Quick stories, big impact"
            videos={shortsVertical}
            seeAllHref="/shorts"
            variant="short"
          />
        )}

        {/* Shorts — landscape (if any) */}
        {shortsLandscape.length > 0 && (
          <ContentRail
            title="Short Films"
            videos={shortsLandscape}
            seeAllHref="/shorts"
            variant="landscape"
          />
        )}

        {/* Music */}
        {music.length > 0 && (
          <ContentRail
            title="Music Videos"
            videos={music}
            seeAllHref="/music"
            variant="landscape"
          />
        )}

        {/* Latest Releases */}
        {latestAll.length > 0 && (
          <ContentRail
            title="Latest Releases"
            videos={latestAll}
            seeAllHref="/explore"
            variant="landscape"
          />
        )}
      </div>

      {/* ── We Also Create — production section ── */}
      <ProductionSection />

      <Footer />
    </main>
  )
}

function ProductionSection() {
  const services = [
    'Brand Films', 'Corporate Videos', 'Short Films', 'Series',
    'Music Videos', 'Social Media Content', 'Reels & Shorts',
    'Cinematography', 'Editing & Post Production', 'YouTube Content',
  ]

  return (
    <section className="border-t border-white/[0.06] mt-8 py-16 md:py-24 px-4 md:px-10">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-violet-400 text-xs font-bold tracking-[0.2em] uppercase mb-4">
          We Also Create
        </p>
        <h2 className="text-white text-3xl md:text-5xl font-bold leading-tight mb-4">
          JR Films is a<br className="hidden md:block" />
          <span className="text-gradient-brand"> Film & Content<br className="hidden md:block" /> Production House.</span>
        </h2>
        <p className="text-zinc-400 text-base md:text-lg leading-relaxed mb-10 max-w-xl mx-auto">
          Everything you watch here, we can create for your brand, story, or business.
        </p>

        {/* Service tags */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {services.map(svc => (
            <span key={svc} className="text-zinc-400 text-sm border border-white/10 px-3 py-1.5 rounded-full hover:border-violet-500/50 hover:text-white transition-colors duration-150">
              {svc}
            </span>
          ))}
        </div>

        <Link
          href="/start-a-project"
          className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white font-bold px-8 py-4 rounded-xl transition-colors duration-150 text-base shadow-xl shadow-violet-900/40"
        >
          Start a Project
          <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
            <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/>
          </svg>
        </Link>
        <p className="text-zinc-600 text-xs mt-4">Mumbai, India · jrftunetalkies@gmail.com</p>
      </div>
    </section>
  )
}
