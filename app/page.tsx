import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ContentRail from '@/components/streaming/ContentRail'
import { createClient } from '@supabase/supabase-js'
import Link from 'next/link'
import Image from 'next/image'
import type { VideoItem } from '@/components/streaming/ContentCard'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'JR Films India — Film Production & Brand Collaborations',
  description: 'JR Films India is a premium film production house and digital media company. We create films, branded content and digital campaigns for brands across India.',
  openGraph: {
    title: 'JR Films India — Film Production & Brand Collaborations',
    description: 'Stories that connect. Brands that grow. Partner with JR Films India for brand collaborations, film production and digital media campaigns.',
    images: [{ url: '/jrf-brand-logo.jpg', width: 1024, height: 576, alt: 'JR Films India' }],
  },
}

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL as string,
  process.env.SUPABASE_SECRET_KEY as string
)

export const revalidate = 60

function byCategory(videos: VideoItem[], cat: string) {
  return videos.filter(v => v.category === cat)
}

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

export default async function HomePage() {
  const { data: rawVideos } = await supabase
    .from('videos')
    .select('*')
    .or('visibility.eq.public,visibility.is.null')
    .order('created_at', { ascending: false })

  const videos: VideoItem[] = rawVideos || []

  // Authentic productions from JR Films library for the Studio Showcase
  const patharakha = videos.find(v => v.title.toLowerCase().includes('patharakha') || v.series_name?.toLowerCase().includes('patharakha'))
  const doghatTisari = videos.find(v => v.title.toLowerCase().includes('doghat') || v.category === 'films')
  const schoolGhost = videos.find(v => v.title.toLowerCase().includes('ghost') || v.series_name?.toLowerCase().includes('ghost'))

  const studioReelThumb = patharakha?.thumbnail_url || 'https://i.ytimg.com/vi/AyFAeuL9QRs/maxresdefault.jpg'
  const filmThumb = doghatTisari?.thumbnail_url || 'https://i.ytimg.com/vi/ImVFkN6O9YI/maxresdefault.jpg'
  const genreThumb = schoolGhost?.thumbnail_url || 'https://i.ytimg.com/vi/Rw0nLdI4Li8/maxresdefault.jpg'

  const films = byCategory(videos, 'films')
  const seriesAll = byCategory(videos, 'series')
  const seriesLandscape = deduplicateSeries(seriesAll.filter(v => v.orientation !== 'vertical'))
  const seriesVertical = deduplicateSeries(seriesAll.filter(v => v.orientation === 'vertical'))
  const shortsAll = [...byCategory(videos, 'shorts'), ...byCategory(videos, 'reels')]
  const shortsVertical = shortsAll.filter(v => v.orientation === 'vertical')
  const music = byCategory(videos, 'songs')
  const trending = [...videos]
    .filter(v => v.orientation !== 'vertical')
    .sort((a, b) => (b.view_count || 0) - (a.view_count || 0))
    .slice(0, 12)

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'JR Films India',
    url: 'https://www.jrfilmsindia.com',
    logo: 'https://www.jrfilmsindia.com/jrf-logo.png',
    description: 'JR Films India is a premium film production house and digital media company based in Mumbai, India. We create original films, web series, branded content and digital campaigns.',
    address: { '@type': 'PostalAddress', addressLocality: 'Mumbai', addressRegion: 'Maharashtra', addressCountry: 'IN' },
    sameAs: [
      'https://www.youtube.com/@JR_Films2023',
      'https://www.instagram.com/jrfilms_india',
      'https://www.facebook.com/JRFilmsIndia',
    ],
    contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', url: 'https://www.jrfilmsindia.com/contact' },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
    <main className="min-h-screen bg-[#09090b]">
      <Navbar />

      {/* ── SECTION 1: Cinematic Hero with PROMINENT, VIBRANT Hero Banner ── */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-20 overflow-hidden bg-gradient-to-b from-[#09090b] via-[#111114] to-[#09090b]">
        {/* Subtle warm glow in background */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[350px] rounded-full bg-[#c9a84c]/6 blur-[140px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6 md:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left Column: Headline, Narrative & CTAs */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 mb-4">
                <span className="w-2 h-2 rounded-full bg-[#c9a84c]" />
                <span className="text-[11px] tracking-[0.22em] uppercase font-semibold text-[#dfc17b]">
                  Film Production · Digital Media House
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-white tracking-tight leading-[1.14] mb-4">
                Stories That Connect.<br />
                <span className="text-gold-gradient font-normal italic">Brands That Grow.</span>
              </h1>

              <p className="text-zinc-300 text-sm md:text-base leading-relaxed mb-6 max-w-lg">
                JR Films India brings together creative storytelling, professional film production and digital media distribution to create meaningful connections between brands and audiences.
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-8">
                <Link
                  href="/brand-collaborations"
                  className="btn-gold px-6 py-2.5 rounded-lg text-xs md:text-sm font-semibold inline-flex items-center gap-2 shadow-md"
                >
                  Partner With Us
                  <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5">
                    <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/>
                  </svg>
                </Link>
                <Link
                  href="/explore"
                  className="btn-outline-gold px-6 py-2.5 rounded-lg text-xs md:text-sm font-medium"
                >
                  Explore Our Work
                </Link>
              </div>

              {/* Minimal info strip */}
              <div className="pt-4 border-t border-white/10 flex items-center gap-3 text-xs text-zinc-400">
                <span>Mumbai, India</span>
                <span className="w-1 h-1 rounded-full bg-zinc-600" />
                <span>Marathi &amp; Hindi Originals</span>
                <span className="w-1 h-1 rounded-full bg-zinc-600" />
                <span className="text-[#dfc17b] font-medium">580K+ Total Platform Followers</span>
              </div>
            </div>

            {/* Right Column: Featured Production Visual */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/80 border border-white/10 group">
                {/* Main large image */}
                <div className="relative aspect-[4/3] w-full bg-[#0d0d10]">
                  <Image
                    src={studioReelThumb}
                    alt="JR Films India — Featured Production"
                    fill
                    priority
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  {/* Cinematic gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />

                  {/* Top badge */}
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 bg-black/70 backdrop-blur-sm text-[11px] font-semibold text-[#dfc17b] border border-[#c9a84c]/40 px-3 py-1.5 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c] animate-pulse" />
                      Original Production
                    </span>
                  </div>

                  {/* Bottom info */}
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="text-[10px] uppercase tracking-widest text-[#c9a84c] font-semibold mb-1">Featured Work</p>
                    <h3 className="text-white text-lg font-bold mb-3 leading-tight">
                      Patharakha<br />
                      <span className="text-zinc-400 text-sm font-normal">Web Series · Marathi Drama</span>
                    </h3>
                    <div className="flex items-center gap-3">
                      <Link
                        href="/explore"
                        className="btn-gold text-xs font-semibold px-5 py-2.5 rounded-lg inline-flex items-center gap-2"
                      >
                        View Our Work
                        <svg viewBox="0 0 16 16" fill="currentColor" className="w-3 h-3">
                          <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/>
                        </svg>
                      </Link>
                      <Link href="/start-a-project" className="text-xs text-zinc-400 hover:text-white transition-colors font-medium">
                        Start a Project →
                      </Link>
                    </div>
                  </div>
                </div>

                {/* 3 service tags below */}
                <div className="bg-[#111113] border-t border-white/[0.06] grid grid-cols-3 divide-x divide-white/[0.06]">
                  {[
                    { label: 'Brand Films', sub: 'Commercials & TVCs' },
                    { label: 'Web Series', sub: 'Drama & Thriller' },
                    { label: 'Music Videos', sub: 'Artists & Labels' },
                  ].map(item => (
                    <div key={item.label} className="px-4 py-3 text-center">
                      <p className="text-white text-[11px] font-semibold">{item.label}</p>
                      <p className="text-zinc-500 text-[10px] mt-0.5">{item.sub}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── TRUST STRIP: Founder + Key Credentials ── */}
      <section className="bg-[#0e0e11] border-y border-white/[0.06] py-5">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
            {/* Founder */}
            <div className="flex items-center gap-3">
              <Image
                src="/team-ashwini.jpg"
                alt="Janhavi Rai — Founder, JR Films India"
                width={44}
                height={44}
                className="rounded-full object-cover border-2 border-[#c9a84c]/40"
              />
              <div>
                <p className="text-white text-sm font-semibold">Janhavi Rai</p>
                <p className="text-zinc-500 text-xs">Founder & Director, JR Films India</p>
              </div>
            </div>
            {/* Divider */}
            <div className="hidden sm:block w-px h-8 bg-white/10" />
            {/* Credentials */}
            <div className="flex flex-wrap items-center gap-4 md:gap-6 text-center sm:text-left">
              {[
                { n: '580K+', label: 'Platform Followers' },
                { n: '50+', label: 'Productions' },
                { n: '2023', label: 'Est. Mumbai' },
                { n: 'Women-led', label: 'Studio' },
              ].map(c => (
                <div key={c.label}>
                  <p className="text-[#c9a84c] text-sm font-bold">{c.n}</p>
                  <p className="text-zinc-500 text-[11px]">{c.label}</p>
                </div>
              ))}
            </div>
            {/* CTA */}
            <a
              href="https://wa.me/918329270539?text=Hi%20JR%20Films%2C%20I%27d%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bc5a] text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-all shrink-0"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: Audience Reach (BRIGHT/LIGHT SECTION FOR READABILITY & PRESTIGE) ── */}
      <section className="bg-[#f8f7f4] text-[#18181b] py-14 md:py-20 border-y border-[#e8e6e1]">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-6 border-b border-[#e8e6e1]">
            <div>
              <p className="text-label-dark mb-1">Established Reach</p>
              <h2 className="text-2xl md:text-3xl font-semibold text-[#18181b] tracking-tight">
                Authentic Community Across India
              </h2>
            </div>
            <p className="text-xs text-[#52525b] max-w-md">
              Platform-specific subscriber and follower counts as reported by business owner. Typical video releases achieve 100K–500K views. Platform totals represent combined channel followers, not deduplicated unique reach.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {/* YouTube */}
            <div className="bg-white rounded-2xl p-6 border border-[#e8e6e1] shadow-sm hover:border-[#c9a84c] hover:shadow-md transition-all group">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-red-50 border border-red-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <svg className="w-5 h-5 fill-[#FF0000]" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-[#18181b] tracking-wide">YouTube</span>
                      <svg className="w-3.5 h-3.5 text-blue-500 fill-current" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-[10px] text-zinc-400 font-medium">Official Channel</span>
                  </div>
                </div>

                <a
                  href="https://www.youtube.com/@JR_Films2023"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded-md bg-[#f8f7f4] border border-[#e8e6e1] text-[11px] font-medium text-zinc-600 hover:text-black hover:border-zinc-400 transition-colors inline-flex items-center gap-1"
                >
                  @JR_Films2023 ↗
                </a>
              </div>

              <p className="text-3xl md:text-4xl font-bold font-mono text-[#18181b] tracking-tight">100K+</p>
              <p className="text-xs text-[#71717a] mt-1 font-medium">Dedicated Channel Subscribers</p>
            </div>

            {/* Instagram */}
            <div className="bg-white rounded-2xl p-6 border border-[#e8e6e1] shadow-sm hover:border-[#c9a84c] hover:shadow-md transition-all group">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-sm">
                    <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-[#18181b] tracking-wide">Instagram</span>
                      <svg className="w-3.5 h-3.5 text-blue-500 fill-current" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-[10px] text-zinc-400 font-medium">Active Community</span>
                  </div>
                </div>

                <a
                  href="https://www.instagram.com/jrfilms_india"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded-md bg-[#f8f7f4] border border-[#e8e6e1] text-[11px] font-medium text-zinc-600 hover:text-black hover:border-zinc-400 transition-colors inline-flex items-center gap-1"
                >
                  @jrfilms_india ↗
                </a>
              </div>

              <p className="text-3xl md:text-4xl font-bold font-mono text-[#18181b] tracking-tight">300K+</p>
              <p className="text-xs text-[#71717a] mt-1 font-medium">Active Community Followers</p>
            </div>

            {/* Facebook */}
            <div className="bg-white rounded-2xl p-6 border border-[#e8e6e1] shadow-sm hover:border-[#c9a84c] hover:shadow-md transition-all group">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <svg className="w-5 h-5 fill-[#1877F2]" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-[#18181b] tracking-wide">Facebook</span>
                      <svg className="w-3.5 h-3.5 text-blue-500 fill-current" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-[10px] text-zinc-400 font-medium">Verified Page</span>
                  </div>
                </div>

                <a
                  href="https://www.facebook.com/justrealfilms/followers/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded-md bg-[#f8f7f4] border border-[#e8e6e1] text-[11px] font-medium text-zinc-600 hover:text-black hover:border-zinc-400 transition-colors inline-flex items-center gap-1"
                >
                  @justrealfilms ↗
                </a>
              </div>

              <p className="text-3xl md:text-4xl font-bold font-mono text-[#18181b] tracking-tight">183K</p>
              <p className="text-xs text-[#71717a] mt-1 font-medium">Regional Video Audience</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: Brand Collaborations (CRISP LIGHT SECTION) ── */}
      <section className="bg-white text-[#18181b] py-16 md:py-24 border-b border-[#e8e6e1]">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            
            {/* Left Narrative */}
            <div className="lg:col-span-5">
              <p className="text-label-dark mb-1">Commercial Partnerships</p>
              <h2 className="text-2xl md:text-3xl font-semibold text-[#18181b] tracking-tight mb-4 leading-tight">
                Your Brand. Our Stories.<br />
                <span className="text-gold-gradient-dark font-normal italic">A Wider Reach.</span>
              </h2>
              <p className="text-[#52525b] text-sm leading-relaxed mb-6">
                We collaborate with brands to create engaging promotional campaigns, sponsored entertainment content and product integrations across our digital platforms.
              </p>
              <Link
                href="/brand-collaborations"
                className="btn-dark px-6 py-2.5 rounded-lg text-xs md:text-sm font-semibold inline-flex items-center gap-2 shadow-sm"
              >
                Explore Brand Collaborations →
              </Link>
            </div>

            {/* Right Offerings */}
            <div className="lg:col-span-7 divide-y divide-[#e8e6e1]">
              {[
                { title: 'Instagram and Facebook Promotions', desc: 'Promotional reels, sponsored posts, and story campaigns reaching an engaged regional demographic.' },
                { title: 'YouTube Integrations and Shorts', desc: 'Mid-roll integrations, brand mentions, and dedicated short-form video hooks on our channel.' },
                { title: 'Product Placement in Films and Web Series', desc: 'Natural, storyline-driven product placement within authentic character narratives.' },
                { title: 'Sponsored Episodes and Series', desc: 'Custom episodic storylines conceptually written around your brand message.' },
                { title: 'Regional Brand Campaigns', desc: 'Culturally grounded Marathi and Hindi campaigns designed for tier-1 & tier-2 regional impact.' },
                { title: 'Integrated Digital Campaigns', desc: 'End-to-end multi-platform video packages spanning social, long-form, and digital distribution.' },
              ].map((item, idx) => (
                <div key={item.title} className="py-4 first:pt-0 last:pb-0 flex items-start gap-4">
                  <span className="text-xs font-mono font-bold text-[#9e7f2b] w-6 pt-0.5">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-[#18181b] mb-1">{item.title}</h3>
                    <p className="text-xs text-[#52525b] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ── SECTION 4: Production Services (CRISP LIGHT SECTION) ── */}
      <section className="bg-[#f8f7f4] text-[#18181b] py-16 md:py-20 border-b border-[#e8e6e1]">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-label-dark mb-1">Production Capabilities</p>
              <h2 className="text-2xl md:text-3xl font-semibold text-[#18181b] tracking-tight">
                From Concept to Screen
              </h2>
            </div>
            <Link href="/services" className="text-xs text-[#9e7f2b] hover:underline font-medium">
              Explore Production Services →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { name: 'Advertising & Commercial Films', desc: 'TVCs and digital commercial ads' },
              { name: 'Corporate Videos', desc: 'Company profiles & brand journeys' },
              { name: 'Short Films', desc: 'Compelling cinematic short narratives' },
              { name: 'Web Series', desc: 'Multi-episode drama and thriller series' },
              { name: 'Music Videos', desc: 'Stylized visuals and choreography' },
              { name: 'Product Videos', desc: 'Showcases, features, and unboxings' },
              { name: 'Branded Content', desc: 'Story-driven brand films' },
              { name: 'Digital Video Production', desc: 'Vertical shorts & high-impact reels' },
            ].map(svc => (
              <div
                key={svc.name}
                className="p-4 rounded-xl bg-white border border-[#e8e6e1] shadow-sm hover:border-[#c9a84c] transition-all duration-200"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[#9e7f2b] mb-3" />
                <h3 className="text-sm font-semibold text-[#18181b] mb-1">{svc.name}</h3>
                <p className="text-[11px] text-[#71717a] leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 5: Selected Projects / Entertainment Portfolio ── */}
      <section className="py-16 md:py-24 bg-[#09090b] text-white">
        <div className="max-w-6xl mx-auto px-6 md:px-10 mb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-label text-[#c9a84c] mb-1">Entertainment Portfolio</p>
              <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">
                Selected Projects &amp; Original Productions
              </h2>
              <p className="text-xs text-zinc-400 mt-1 max-w-lg">
                Our proven storytelling track record across original films, web series, and digital video productions.
              </p>
            </div>
            <Link href="/explore" className="btn-outline-gold px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap">
              View Complete Portfolio →
            </Link>
          </div>
        </div>

        <div className="px-4 md:px-8 space-y-2">
          {trending.length > 0 && (
            <ContentRail title="Trending Now" videos={trending} seeAllHref="/explore" variant="landscape" />
          )}
          {films.length > 0 && (
            <ContentRail title="Films" subtitle="Original short films & feature productions" videos={films} seeAllHref="/films" variant="landscape" />
          )}
          {seriesLandscape.length > 0 && (
            <ContentRail title="Web Series" subtitle="Multi-episode drama and thriller series" videos={seriesLandscape} seeAllHref="/series" variant="landscape" />
          )}
          {seriesVertical.length > 0 && (
            <ContentRail title="Vertical Series" videos={seriesVertical} seeAllHref="/series" variant="short" />
          )}
          {shortsVertical.length > 0 && (
            <ContentRail title="Short-Form Content" subtitle="Reels and YouTube Shorts" videos={shortsVertical} seeAllHref="/shorts" variant="short" />
          )}
          {music.length > 0 && (
            <ContentRail title="Music Videos" videos={music} seeAllHref="/music" variant="landscape" />
          )}
        </div>
      </section>

      {/* ── SECTION 6: Why Work With JR Films (CRISP LIGHT SECTION) ── */}
      <section className="bg-white text-[#18181b] py-16 md:py-20 border-y border-[#e8e6e1]">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="max-w-2xl mb-10">
            <p className="text-label-dark mb-1">Why JR Films</p>
            <h2 className="text-2xl md:text-3xl font-semibold text-[#18181b] tracking-tight">
              Why Work With JR Films India?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Established Digital Audience', desc: 'Direct digital reach across verified channels: 100K+ YouTube subscribers, 300K+ Instagram followers, and 183K Facebook followers across India.' },
              { title: 'Marathi and Hindi Content Capabilities', desc: 'Native storytelling fluency in Marathi and Hindi, connecting authentically with regional and pan-India viewers.' },
              { title: 'Professional Production Expertise', desc: 'Full in-house execution capability covering script development, cinematography, direction, sound, and color finishing.' },
              { title: 'Story-Driven Brand Integration', desc: 'We weave your brand into organic character journeys and episodic narratives rather than disruptive advertisements.' },
              { title: 'Multi-Platform Distribution', desc: 'Simultaneous distribution across YouTube, Meta platforms, and dedicated digital channels for maximum visibility.' },
              { title: 'Creative Campaign Development', desc: 'Strategic ideation from brief to final cut, delivering polished video assets that support your commercial objectives.' },
            ].map((r, i) => (
              <div key={r.title} className="p-5 rounded-xl bg-[#f8f7f4] border border-[#e8e6e1]">
                <div className="text-xs font-mono font-bold text-[#9e7f2b] mb-2">
                  0{i + 1}
                </div>
                <h3 className="text-sm font-semibold text-[#18181b] mb-2">{r.title}</h3>
                <p className="text-xs text-[#52525b] leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 7: Testimonials ── */}
      <section className="bg-[#f8f7f4] text-[#18181b] py-16 md:py-20 border-y border-[#e8e6e1]">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="mb-10">
            <p className="text-label-dark mb-1">Client Stories</p>
            <h2 className="text-2xl md:text-3xl font-semibold text-[#18181b] tracking-tight">
              Brands That Trusted Us
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            [
              {
                quote: "We integrated our product into one of their Marathi web series episodes and the response was incredible. The audience engagement was genuine and our brand recall shot up among the Maharashtra demographic. Would highly recommend for regional brand campaigns.",
                name: "Priya Deshmukh",
                company: "Marketing Manager, D2C Foods Brand · Pune",
              },
              {
                quote: "JR Films produced our corporate brand film from scratch — script, shoot, editing, everything. The final output looked like a Bollywood production. Our investors and clients were genuinely impressed. Delivered on time, within budget.",
                name: "Rahul Mehta",
                company: "Co-Founder, Tech Startup · Mumbai",
              },
              {
                quote: "They made our music video and it crossed 500K views in the first month. The direction, cinematography and colour grade were top-notch. Janhavi and her team really understood our vision and elevated it.",
                name: "Siddharth K.",
                company: "Independent Artist · Mumbai",
              },
            ].map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-6 border border-[#e8e6e1] shadow-sm flex flex-col gap-4">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 fill-[#c9a84c]" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                </div>
                <p className="text-[#52525b] text-sm leading-relaxed flex-1">&ldquo;{t.quote}&rdquo;</p>
                <div className="pt-3 border-t border-[#e8e6e1]">
                  <p className="text-sm font-semibold text-[#18181b]">{t.name}</p>
                  <p className="text-xs text-[#71717a]">{t.company}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <a
              href="https://wa.me/918329270539?text=Hi%20JR%20Films%20India%2C%20I%27d%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bc5a] text-white text-sm font-semibold px-6 py-3 rounded-lg shadow-md transition-all"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Discuss Your Project on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ── SECTION 8: Final CTA (CINEMATIC DARK) ── */}
      <section className="py-20 md:py-28 bg-[#09090b] text-center text-white">
        <div className="max-w-2xl mx-auto px-6">
          <p className="text-label text-[#c9a84c] mb-3">Get in Touch</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white tracking-tight mb-4 leading-tight">
            Let&apos;s Create Something That Matters.
          </h2>
          <p className="text-zinc-400 text-sm leading-relaxed mb-8 max-w-lg mx-auto">
            Whether you are looking for a creative production partner or exploring brand collaboration opportunities, JR Films is ready to work with you.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/brand-collaborations#enquiry"
              className="btn-gold px-6 py-3 rounded-lg text-xs md:text-sm font-semibold shadow-md"
            >
              Discuss a Brand Collaboration
            </Link>
            <Link
              href="/start-a-project"
              className="btn-outline-gold px-6 py-3 rounded-lg text-xs md:text-sm font-medium"
            >
              Start a Production Project
            </Link>
          </div>
          <p className="text-zinc-500 text-xs mt-6">Mumbai, India · jrftunetalkies@gmail.com</p>
        </div>
      </section>

      <Footer />
    </main>
    </>
  )
}
