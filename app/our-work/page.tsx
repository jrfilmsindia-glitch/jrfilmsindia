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

function deduplicateSeries(seriesVideos: VideoItem[]): VideoItem[] {
  const seen = new Map<string, VideoItem>()
  const standalone: VideoItem[] = []
  for (const v of seriesVideos) {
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

  const music = videos.filter(v => v.category === 'songs')

  return (
    <main className="min-h-screen bg-[#09090b] text-[#e4e4e7]">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 px-6 text-center overflow-hidden bg-[#09090b]">
        <div className="max-w-3xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c]" />
            <span className="text-[11px] tracking-[0.2em] uppercase font-semibold text-[#dfc17b]">
              Entertainment &amp; Production Portfolio
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-tight leading-[1.15] mb-4">
            Original Stories.<br />
            <span className="text-gold-gradient font-normal italic">Visual Excellence.</span>
          </h1>

          <p className="text-zinc-400 text-xs md:text-sm max-w-xl mx-auto leading-relaxed mb-6">
            A showcase of our original films, web series, Marathi &amp; Hindi productions, music videos, and digital short-form storytelling.
          </p>

          <div className="flex flex-wrap gap-2 justify-center">
            <a href="#films" className="px-3 py-1.5 rounded-full border border-white/10 text-xs text-zinc-300 hover:border-[#c9a84c] hover:text-[#c9a84c] transition-colors">
              Films ({films.length})
            </a>
            <a href="#series" className="px-3 py-1.5 rounded-full border border-white/10 text-xs text-zinc-300 hover:border-[#c9a84c] hover:text-[#c9a84c] transition-colors">
              Web Series ({seriesUniq.length})
            </a>
            <a href="#music" className="px-3 py-1.5 rounded-full border border-white/10 text-xs text-zinc-300 hover:border-[#c9a84c] hover:text-[#c9a84c] transition-colors">
              Music Videos ({music.length})
            </a>
            <a href="#shorts" className="px-3 py-1.5 rounded-full border border-white/10 text-xs text-zinc-300 hover:border-[#c9a84c] hover:text-[#c9a84c] transition-colors">
              Short-Form ({shortsAll.length})
            </a>
          </div>
        </div>

        <div className="section-divider-gold absolute bottom-0 inset-x-0" />
      </section>

      {/* Content Portfolio Sections */}
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-12 space-y-16">

        {/* 1. Films */}
        {films.length > 0 && (
          <section id="films">
            <div className="flex items-baseline justify-between mb-6 pb-3 border-b border-white/[0.08]">
              <div>
                <p className="text-label text-[#c9a84c] mb-0.5">Narrative Productions</p>
                <h2 className="text-xl md:text-2xl font-semibold text-white tracking-tight">Original Films</h2>
              </div>
              <Link href="/films" className="text-xs text-[#c9a84c] hover:underline font-medium">
                View All Films →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {films.map(v => (
                <ContentCard key={v.id} video={v} variant="landscape" />
              ))}
            </div>
          </section>
        )}

        {/* 2. Web Series */}
        {seriesUniq.length > 0 && (
          <section id="series">
            <div className="flex items-baseline justify-between mb-6 pb-3 border-b border-white/[0.08]">
              <div>
                <p className="text-label text-[#c9a84c] mb-0.5">Multi-Episode Storytelling</p>
                <h2 className="text-xl md:text-2xl font-semibold text-white tracking-tight">Original Web Series</h2>
              </div>
              <Link href="/series" className="text-xs text-[#c9a84c] hover:underline font-medium">
                View All Series →
              </Link>
            </div>

            {seriesLandscape.length > 0 && (
              <div className="mb-6">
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
            <div className="flex items-baseline justify-between mb-6 pb-3 border-b border-white/[0.08]">
              <div>
                <p className="text-label text-[#c9a84c] mb-0.5">Audio-Visual Craft</p>
                <h2 className="text-xl md:text-2xl font-semibold text-white tracking-tight">Music Videos</h2>
              </div>
              <Link href="/music" className="text-xs text-[#c9a84c] hover:underline font-medium">
                View All Music →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {music.map(v => (
                <ContentCard key={v.id} video={v} variant="landscape" />
              ))}
            </div>
          </section>
        )}

        {/* 4. Shorts & Reels */}
        {shortsVertical.length > 0 && (
          <section id="shorts">
            <div className="flex items-baseline justify-between mb-6 pb-3 border-b border-white/[0.08]">
              <div>
                <p className="text-label text-[#c9a84c] mb-0.5">High-Impact Vertical Stories</p>
                <h2 className="text-xl md:text-2xl font-semibold text-white tracking-tight">Shorts &amp; Reels</h2>
              </div>
              <Link href="/shorts" className="text-xs text-[#c9a84c] hover:underline font-medium">
                View All Shorts →
              </Link>
            </div>
            <ContentRail videos={shortsVertical} variant="short" />
          </section>
        )}

      </div>

      {/* Production & Collaboration Callout */}
      <section className="py-16 bg-[#0e0e11] border-t border-white/[0.08] text-center">
        <div className="max-w-2xl mx-auto px-6">
          <p className="text-label text-[#c9a84c] mb-2">Production Capabilities</p>
          <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-tight mb-3">
            Have a Project in Mind?
          </h2>
          <p className="text-zinc-400 text-xs md:text-sm mb-6 leading-relaxed">
            From branded content campaigns leveraging our 580K+ combined platform followers across YouTube, Instagram, and Facebook, to full-scale commercial film production for your business.
          </p>

          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              href="/brand-collaborations"
              className="btn-gold px-6 py-2.5 rounded-lg font-semibold text-xs md:text-sm shadow-md"
            >
              Partner With Us
            </Link>
            <Link
              href="/start-a-project"
              className="btn-outline-gold px-6 py-2.5 rounded-lg font-medium text-xs md:text-sm"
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
