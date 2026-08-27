import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import VideoThumbnail from '@/components/VideoThumbnail'
import { createClient } from '@supabase/supabase-js'

export const revalidate = 0

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL as string,
  process.env.SUPABASE_SECRET_KEY as string
)

const CATEGORY_LABELS: Record<string, string> = {
  films: 'Short Films',
  series: 'Web Series',
  shorts: 'Shorts & Reels',
  songs: 'Songs',
  'behind the scenes': 'Behind the Scenes',
}

const CATEGORY_ORDER = ['films', 'series', 'shorts', 'songs', 'behind the scenes']

function formatViews(n: number) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M'
  if (n >= 1_000) return (n / 1_000).toFixed(1) + 'K'
  return n.toString()
}

export default async function OurWorkPage() {
  const { data: videos } = await supabase
    .from('videos')
    .select('*')
    .eq('visibility', 'public')
    .order('created_at', { ascending: false })

  const all = videos || []

  // Group series so each series appears once (using first episode as representative)
  const seenSeries = new Set<string>()
  const items: any[] = []
  all.forEach(v => {
    if (v.category === 'series' && v.series_name) {
      if (seenSeries.has(v.series_name)) return
      seenSeries.add(v.series_name)
      const eps = all.filter(x => x.series_name === v.series_name)
      items.push({ ...v, _episodeCount: eps.length, _displayTitle: v.series_name })
    } else {
      items.push({ ...v, _displayTitle: v.title })
    }
  })

  // Group by category
  const byCategory: Record<string, any[]> = {}
  items.forEach(v => {
    const cat = v.category || 'other'
    if (!byCategory[cat]) byCategory[cat] = []
    byCategory[cat].push(v)
  })

  const featuredItems = items.filter(v => v.featured).slice(0, 3)

  return (
    <main className="min-h-screen bg-[#08060f] text-white">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-16 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(124,58,237,0.25),transparent)] pointer-events-none" />
        <p className="text-purple-400 text-xs font-bold tracking-[0.3em] uppercase mb-4">Portfolio</p>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 bg-gradient-to-br from-white via-white to-purple-300 bg-clip-text text-transparent">
          Our Work
        </h1>
        <p className="text-gray-400 text-base md:text-lg max-w-xl mx-auto mb-8">
          Films, series, branded content and digital stories — crafted with purpose and precision.
        </p>
        <Link
          href="/start-a-project"
          className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white font-bold px-7 py-3.5 rounded-xl transition-all shadow-lg shadow-purple-900/40 text-sm"
        >
          Start a Project
          <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
            <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/>
          </svg>
        </Link>
      </section>

      {/* Featured Work */}
      {featuredItems.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 mb-16">
          <h2 className="text-white font-bold text-sm uppercase tracking-widest mb-6 opacity-60">Featured Work</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredItems.map(v => (
              <ProjectCard key={v.id} video={v} featured />
            ))}
          </div>
        </section>
      )}

      {/* By Category */}
      <section className="max-w-6xl mx-auto px-6 pb-20 space-y-16">
        {CATEGORY_ORDER.filter(cat => byCategory[cat]?.length).map(cat => (
          <div key={cat}>
            <div className="flex items-center gap-4 mb-6">
              <h2 className="text-white font-bold text-base">{CATEGORY_LABELS[cat] || cat}</h2>
              <div className="flex-1 h-px bg-white/6" />
              <span className="text-gray-600 text-xs">{byCategory[cat].length} title{byCategory[cat].length > 1 ? 's' : ''}</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {byCategory[cat].map((v: any) => (
                <ProjectCard key={v.id} video={v} />
              ))}
            </div>
          </div>
        ))}
        {/* Other categories */}
        {Object.keys(byCategory).filter(cat => !CATEGORY_ORDER.includes(cat)).map(cat => (
          <div key={cat}>
            <div className="flex items-center gap-4 mb-6">
              <h2 className="text-white font-bold text-base capitalize">{cat}</h2>
              <div className="flex-1 h-px bg-white/6" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {byCategory[cat].map((v: any) => (
                <ProjectCard key={v.id} video={v} />
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="border-t border-white/5 px-6 py-20 text-center">
        <div className="max-w-lg mx-auto">
          <h2 className="text-3xl font-extrabold text-white mb-4">Have a similar project in mind?</h2>
          <p className="text-gray-400 text-base mb-8">We'd love to hear about your vision and how we can help bring it to life.</p>
          <Link href="/start-a-project" className="bg-purple-600 hover:bg-purple-500 text-white font-bold px-8 py-3.5 rounded-xl transition text-sm shadow-lg shadow-purple-900/40">
            Start a Project
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}

function ProjectCard({ video, featured }: { video: any; featured?: boolean }) {
  const isVertical = video.orientation === 'vertical'
  return (
    <Link href={`/watch/${video.id}`} className="group block">
      <div className={`relative ${isVertical ? 'aspect-[9/16]' : 'aspect-video'} bg-[#1a1020] rounded-xl overflow-hidden ring-1 ring-white/8 group-hover:ring-purple-500/40 transition-all duration-200 group-hover:shadow-xl group-hover:shadow-purple-900/20`}>
        <VideoThumbnail
          src={video.thumbnail_url}
          alt={video._displayTitle}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          category={video.category}
        />
        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        {/* Hover play */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200">
          <div className="w-11 h-11 rounded-full bg-white/90 flex items-center justify-center shadow-xl scale-90 group-hover:scale-100 transition-transform duration-200">
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-black ml-0.5">
              <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
            </svg>
          </div>
        </div>
        {/* Badges */}
        {video._episodeCount && (
          <div className="absolute top-2 left-2 bg-purple-600/90 text-white text-[10px] font-bold px-2 py-1 rounded-md">
            {video._episodeCount} eps
          </div>
        )}
        {featured && video.featured && (
          <div className="absolute top-2 right-2 bg-white/10 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded-md border border-white/20">
            Featured
          </div>
        )}
        {video.view_count > 0 && (
          <div className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] px-2 py-1 rounded-md">
            {formatViews(video.view_count)} views
          </div>
        )}
        {/* Title overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-3">
          <p className="text-white text-xs font-semibold leading-snug line-clamp-2 drop-shadow-sm">
            {video._displayTitle}
          </p>
        </div>
      </div>
    </Link>
  )
}
