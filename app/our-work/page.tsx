import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { createClient } from '@supabase/supabase-js'
import ContentCard, { type VideoItem } from '@/components/streaming/ContentCard'
import ContentRail from '@/components/streaming/ContentRail'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Our Work | JR Films India — Films, Web Series & Branded Content',
  description: 'Explore the complete entertainment and production portfolio of JR Films India: original short films, web series, Marathi and Hindi content, music videos, and digital video productions.',
  openGraph: {
    title: 'Our Work | JR Films India',
    description: 'Original films, web series, music videos and commercial video productions from JR Films India.',
  },
}

export const revalidate = 60

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL as string,
  process.env.SUPABASE_SECRET_KEY as string
)

function deduplicateSeries(videos: VideoItem[]): VideoItem[] {
  const seen = new Map<string, VideoItem>()
  const standalone: VideoItem[] = []
  for (const v of videos) {
    if (v.series_name) {
      if (!seen.has(v.series_name)) seen.set(v.series_name, { ...v, title: v.series_name })
    } else {
      standalone.push(v)
    }
  }
  return [...Array.from(seen.values()), ...standalone]
}

export default async function OurWorkPage() {
  const { data: rawVideos } = await supabase
    .from('videos')
    .select('*')
    .or('visibility.eq.public,visibility.is.null')
    .order('created_at', { ascending: false })

  const videos: VideoItem[] = rawVideos || []

  const films = videos.filter(v => v.category === 'films')
  const seriesAll = videos.filter(v => v.category === 'series')
  const seriesUniq = deduplicateSeries(seriesAll)
  const seriesLandscape = seriesUniq.filter(v => v.orientation !== 'vertical')
  const seriesVertical = seriesUniq.filter(v => v.orientation === 'vertical')

  const shortsAll = videos.filter(v => v.category === 'shorts' || v.category === 'reels')
  const shortsVertical = shortsAll.filter(v => v.orientation === 'vertical')
  const shortsLandscape = shortsAll.filter(v => v.orientation !== 'vertical')

  const music = videos.filter(v => v.category === 'songs')

  return (
    <main className="min-h-screen bg-[#0d0d0d] text-white">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-44 md:pb-28 px-6 text-center overflow-hidden bg-[#0d0d0d]">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] rounded-full bg-[#c9a84c]/5 blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto relative z-10">
          <p className="text-label text-[#c9a84c] mb-6 flex items-center justify-center gap-3">
            <span className="w-8 h-px bg-[#c9a84c]" />
            Entertainment &amp; Production Portfolio
            <span className="w-8 h-px bg-[#c9a84c]" />
          </p>
          <h1 className="text-cinematic text-white text-fluid-2xl mb-8 leading-[0.98]">
            Original Stories.<br />
            <span className="text-gold-gradient">Visual Excellence.</span>
          </h1>
          <p className="text-zinc-400 text-base md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
            A showcase of our original films, web series, Marathi &amp; Hindi productions, music videos, and digital short-form storytelling.
          </p>

          <div className="flex flex-wrap gap-3 justify-center">
            <a href="#films" className="px-4 py-2 rounded-full border border-white/10 text-xs font-semibold hover:border-[#c9a84c] hover:text-[#c9a84c] transition-colors">
              Films ({films.length})
            </a>
            <a href="#series" className="px-4 py-2 rounded-full border border-white/10 text-xs font-semibold hover:border-[#c9a84c] hover:text-[#c9a84c] transition-colors">
              Web Series ({seriesUniq.length})
            </a>
            <a href="#music" className="px-4 py-2 rounded-full border border-white/10 text-xs font-semibold hover:border-[#c9a84c] hover:text-[#c9a84c] transition-colors">
              Music Videos ({music.length})
            </a>
            <a href="#shorts" className="px-4 py-2 rounded-full border border-white/10 text-xs font-semibold hover:border-[#c9a84c] hover:text-[#c9a84c] transition-colors">
              Short-Form Content ({shortsAll.length})
            </a>
          </div>
        </div>

        <div className="section-divider-gold absolute bottom-0 inset-x-0" />
      </section>

      {/* Content Portfolio Sections */}
      <div className="max-w-7xl mx-auto px-6 py-16 space-y-20">

        {/* 1. Films */}
        {films.length > 0 && (
          <section id="films">
            <div className="flex items-baseline justify-between mb-8 pb-4 border-b border-white/[0.08]">
              <div>
                <p className="text-label text-[#c9a84c] mb-1">Feature &amp; Short Narratives</p>
                <h2 className="text-2xl md:text-3xl font-extrabold text-white">Films</h2>
              </div>
              <Link href="/films" className="text-xs text-[#c9a84c] hover:underline font-semibold">
                Explore All Films →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {films.map(v => (
                <ContentCard key={v.id} video={v} variant="landscape" />
              ))}
            </div>
          </section>
        )}

        {/* 2. Web Series */}
        {seriesUniq.length > 0 && (
          <section id="series">
            <div className="flex items-baseline justify-between mb-8 pb-4 border-b border-white/[0.08]">
              <div>
                <p className="text-label text-[#c9a84c] mb-1">Multi-Episode Narratives</p>
                <h2 className="text-2xl md:text-3xl font-extrabold text-white">Original Web Series</h2>
              </div>
              <Link href="/series" className="text-xs text-[#c9a84c] hover:underline font-semibold">
                View All Series →
              </Link>
            </div>

            {seriesLandscape.length > 0 && (
              <div className="mb-8">
                <ContentRail title="Landscape Series Releases" videos={seriesLandscape} variant="landscape" />
              </div>
            )}

            {seriesVertical.length > 0 && (
              <div>
                <ContentRail title="Vertical-Format Series" videos={seriesVertical} variant="short" />
              </div>
            )}
          </section>
        )}

        {/* 3. Music Videos */}
        {music.length > 0 && (
          <section id="music">
            <div className="flex items-baseline justify-between mb-8 pb-4 border-b border-white/[0.08]">
              <div>
                <p className="text-label text-[#c9a84c] mb-1">Audio-Visual Productions</p>
                <h2 className="text-2xl md:text-3xl font-extrabold text-white">Music Videos</h2>
              </div>
              <Link href="/music" className="text-xs text-[#c9a84c] hover:underline font-semibold">
                View All Music →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {music.map(v => (
                <ContentCard key={v.id} video={v} variant="landscape" />
              ))}
            </div>
          </section>
        )}

        {/* 4. Shorts & Reels */}
        {shortsVertical.length > 0 && (
          <section id="shorts">
            <div className="flex items-baseline justify-between mb-8 pb-4 border-b border-white/[0.08]">
              <div>
                <p className="text-label text-[#c9a84c] mb-1">High-Impact Vertical Stories</p>
                <h2 className="text-2xl md:text-3xl font-extrabold text-white">Shorts &amp; Reels</h2>
              </div>
              <Link href="/shorts" className="text-xs text-[#c9a84c] hover:underline font-semibold">
                View All Shorts →
              </Link>
            </div>
            <ContentRail videos={shortsVertical} variant="short" />
          </section>
        )}

      </div>

      {/* Production & Collaboration Callout */}
      <section className="py-20 bg-[#111111] relative text-center">
        <div className="section-divider-gold absolute top-0 inset-x-0" />
        <div className="max-w-3xl mx-auto px-6">
          <p className="text-label text-[#c9a84c] mb-4">Commercial Production</p>
          <h2 className="text-cinematic text-white text-3xl md:text-5xl mb-6">
            Everything You See Here, We Can Produce For You.
          </h2>
          <p className="text-zinc-400 text-base mb-10 leading-relaxed">
            From branded content campaigns reaching our 700K+ combined digital community to full-scale commercial film production for your business.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/brand-collaborations"
              className="btn-gold px-8 py-4 rounded-xl font-bold text-sm shadow-xl shadow-yellow-900/20"
            >
              Partner With Us
            </Link>
            <Link
              href="/start-a-project"
              className="btn-outline-gold px-8 py-4 rounded-xl font-semibold text-sm"
            >
              Start a Production Project
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
