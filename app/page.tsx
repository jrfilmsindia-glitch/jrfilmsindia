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

  // Hero is pinned to video ID 21 (School Diaries)
  const heroVideo = videos.find(v => v.id === 21)
  const doghatTisari = videos.find(v => v.title.toLowerCase().includes('doghat') || (v.category === 'films' && v.id !== 21))
  const schoolGhost = videos.find(v => v.title.toLowerCase().includes('ghost') || v.series_name?.toLowerCase().includes('ghost'))

  const heroBg = heroVideo?.thumbnail_url || 'https://i.ytimg.com/vi/Rw0nLdI4Li8/maxresdefault.jpg'
  const heroTitle = heroVideo?.title || 'School Diaries'
  const heroCategory = heroVideo?.category === 'films' ? 'Short Film' : 'Web Series'
  const filmThumb = doghatTisari?.thumbnail_url || 'https://i.ytimg.com/vi/ImVFkN6O9YI/maxresdefault.jpg'
  const genreThumb = schoolGhost?.thumbnail_url || 'https://i.ytimg.com/vi/AyFAeuL9QRs/maxresdefault.jpg'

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
    description: 'JR Films India is a premium film production house and digital media company based in Mumbai, India.',
    address: { '@type': 'PostalAddress', addressLocality: 'Mumbai', addressRegion: 'Maharashtra', addressCountry: 'IN' },
    sameAs: ['https://www.youtube.com/@JR_Films2023', 'https://www.instagram.com/jrfilms_india', 'https://www.facebook.com/JRFilmsIndia'],
    contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', url: 'https://www.jrfilmsindia.com/contact' },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />

      {/* ── HERO: Full-bleed cinematic ── */}
      <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
        {/* Full-bleed film still */}
        <div className="absolute inset-0">
          <Image
            src={heroBg}
            alt={heroTitle}
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          {/* Cinematic gradient — heavy at bottom for text legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
        </div>

        <Navbar />

        {/* Hero content — anchored to bottom */}
        <div className="relative z-10 max-w-6xl mx-auto w-full px-6 md:px-10 pb-16 md:pb-24">
          {/* Now showing badge — top right */}
          <Link href="/watch/21" className="absolute top-0 right-10 hidden md:flex items-center gap-2 text-[11px] text-white/60 hover:text-white/90 transition-colors mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c] animate-pulse" />
            <span className="uppercase tracking-[0.18em] font-medium">{heroCategory} · {heroTitle}</span>
            <span className="ml-1">↗</span>
          </Link>

          <div className="max-w-2xl">
            <p className="text-[11px] tracking-[0.25em] uppercase text-[#c9a84c] font-semibold mb-5">
              Film Production · Digital Media House · Mumbai
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-white tracking-tight leading-[1.08] mb-6">
              Stories That Connect.<br />
              <em className="font-normal not-italic" style={{color:'#dfc17b'}}>Brands That Grow.</em>
            </h1>
            <p className="text-white/60 text-sm md:text-base leading-relaxed mb-8 max-w-lg">
              Original Marathi and Hindi films, web series, and brand content reaching 580K+ followers across India.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/brand-collaborations"
                className="btn-gold px-6 py-3 rounded-lg text-sm font-semibold inline-flex items-center gap-2"
              >
                Partner With Us
                <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5">
                  <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/>
                </svg>
              </Link>
              <Link
                href="/explore"
                className="px-6 py-3 rounded-lg text-sm font-medium text-white/80 hover:text-white border border-white/20 hover:border-white/40 transition-colors"
              >
                Explore Our Work
              </Link>
            </div>
          </div>

          {/* Two film thumbnails — bottom right */}
          <div className="hidden lg:grid grid-cols-2 gap-3 absolute bottom-0 right-10 w-80 pb-16">
            {[
              { src: filmThumb, label: 'Short Film', title: 'Doghat Tisari' },
              { src: genreThumb, label: 'Web Series', title: 'School Ghost' },
            ].map(item => (
              <Link key={item.title} href="/explore" className="relative rounded-lg overflow-hidden group block aspect-video">
                <Image src={item.src} alt={item.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="160px" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-2 left-2">
                  <p className="text-white text-[10px] font-semibold leading-tight">{item.title}</p>
                  <p className="text-[#c9a84c] text-[9px]">{item.label}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-40">
          <span className="text-[9px] tracking-[0.2em] text-white uppercase">Scroll</span>
          <div className="w-px h-8 bg-white/40" />
        </div>
      </section>

      {/* ── REACH STRIP ── */}
      <section className="bg-[#0a0a0a] text-white border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-10 md:py-14">
          <div className="grid grid-cols-3 gap-0 divide-x divide-white/10">
            {[
              { n: '100K+', label: 'YouTube Subscribers', sub: '@JR_Films2023', href: 'https://www.youtube.com/@JR_Films2023' },
              { n: '300K+', label: 'Instagram Followers', sub: '@jrfilms_india', href: 'https://www.instagram.com/jrfilms_india' },
              { n: '183K', label: 'Facebook Audience', sub: '@justrealfilms', href: 'https://www.facebook.com/justrealfilms/' },
            ].map(item => (
              <a key={item.n} href={item.href} target="_blank" rel="noopener noreferrer" className="px-6 md:px-10 first:pl-0 last:pr-0 group">
                <p className="text-3xl md:text-4xl font-semibold tracking-tight text-white mb-1 group-hover:text-[#c9a84c] transition-colors">{item.n}</p>
                <p className="text-xs text-white/50 font-medium">{item.label}</p>
                <p className="text-[10px] text-white/30 mt-0.5">{item.sub} ↗</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── BRAND COLLABORATIONS ── */}
      <section className="bg-white py-20 md:py-28 border-b border-zinc-100">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20">
            <div className="lg:col-span-4 lg:sticky lg:top-24 self-start">
              <p className="text-[11px] tracking-[0.22em] uppercase text-[#9e7f2b] font-semibold mb-3">Commercial Partnerships</p>
              <h2 className="text-3xl md:text-4xl font-semibold text-zinc-900 tracking-tight leading-tight mb-5">
                Your Brand.<br />Our Stories.
              </h2>
              <p className="text-zinc-500 text-sm leading-relaxed mb-7">
                We embed brands into authentic regional storytelling — not ads, but content audiences actually want to watch.
              </p>
              <Link href="/brand-collaborations" className="btn-gold px-5 py-2.5 rounded-lg text-sm font-semibold inline-flex items-center gap-2">
                Explore Collaborations →
              </Link>
            </div>

            <div className="lg:col-span-8">
              {[
                { n: '01', title: 'Instagram & Facebook Promotions', desc: 'Promotional reels, sponsored posts and story campaigns reaching an engaged regional demographic.' },
                { n: '02', title: 'YouTube Integrations & Shorts', desc: 'Mid-roll brand mentions, dedicated short-form video hooks, and channel integrations.' },
                { n: '03', title: 'Product Placement in Films & Series', desc: 'Natural, storyline-driven placement within authentic character narratives audiences trust.' },
                { n: '04', title: 'Sponsored Episodes & Series', desc: 'Custom episodic storylines written around your brand message — not interruptions.' },
                { n: '05', title: 'Regional Brand Campaigns', desc: 'Marathi and Hindi campaigns designed for tier-1 & tier-2 regional impact.' },
                { n: '06', title: 'Integrated Digital Campaigns', desc: 'End-to-end multi-platform packages spanning social, long-form, and digital distribution.' },
              ].map((item) => (
                <div key={item.n} className="flex gap-6 py-6 border-b border-zinc-100 last:border-0 group">
                  <span className="text-xs font-mono text-[#9e7f2b] opacity-60 pt-0.5 w-6 shrink-0">{item.n}</span>
                  <div>
                    <h3 className="text-base font-semibold text-zinc-900 mb-1.5 group-hover:text-[#9e7f2b] transition-colors">{item.title}</h3>
                    <p className="text-sm text-zinc-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PRODUCTION SERVICES ── */}
      <section className="bg-[#0a0a0a] text-white py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-8 border-b border-white/10">
            <div>
              <p className="text-[11px] tracking-[0.22em] uppercase text-[#c9a84c] font-semibold mb-3">Production Capabilities</p>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">From Concept to Screen</h2>
            </div>
            <Link href="/services" className="text-sm text-white/50 hover:text-white transition-colors whitespace-nowrap">
              All Services →
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-white/10">
            {[
              { name: 'Advertising Films', desc: 'TVCs & digital commercials' },
              { name: 'Corporate Videos', desc: 'Company profiles & brand stories' },
              { name: 'Short Films', desc: 'Cinematic short narratives' },
              { name: 'Web Series', desc: 'Drama & thriller series' },
              { name: 'Music Videos', desc: 'Stylized visual production' },
              { name: 'Product Videos', desc: 'Showcases & unboxings' },
              { name: 'Branded Content', desc: 'Story-driven brand films' },
              { name: 'Reels & Shorts', desc: 'Vertical & high-impact content' },
            ].map((svc, i) => (
              <div key={svc.name} className={`px-5 py-6 ${i >= 4 ? 'border-t border-white/10' : ''} ${i === 4 ? 'border-l-0' : ''}`}>
                <h3 className="text-sm font-semibold text-white mb-1.5">{svc.name}</h3>
                <p className="text-xs text-white/40 leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VIDEO PORTFOLIO ── */}
      <section className="py-16 md:py-24 bg-[#f7f5f2]">
        <div className="max-w-6xl mx-auto px-6 md:px-10 mb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-[11px] tracking-[0.22em] uppercase text-[#9e7f2b] font-semibold mb-2">Entertainment Portfolio</p>
              <h2 className="text-2xl md:text-3xl font-semibold text-zinc-900 tracking-tight">
                Original Productions
              </h2>
            </div>
            <Link href="/explore" className="btn-outline-gold px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap">
              View All Work →
            </Link>
          </div>
        </div>

        <div className="px-4 md:px-8 space-y-2">
          {trending.length > 0 && <ContentRail title="Trending Now" videos={trending} seeAllHref="/explore" variant="landscape" />}
          {films.length > 0 && <ContentRail title="Films" subtitle="Original short films & feature productions" videos={films} seeAllHref="/films" variant="landscape" />}
          {seriesLandscape.length > 0 && <ContentRail title="Web Series" subtitle="Multi-episode drama and thriller series" videos={seriesLandscape} seeAllHref="/series" variant="landscape" />}
          {seriesVertical.length > 0 && <ContentRail title="Vertical Series" videos={seriesVertical} seeAllHref="/series" variant="short" />}
          {shortsVertical.length > 0 && <ContentRail title="Short-Form Content" subtitle="Reels and YouTube Shorts" videos={shortsVertical} seeAllHref="/shorts" variant="short" />}
          {music.length > 0 && <ContentRail title="Music Videos" videos={music} seeAllHref="/music" variant="landscape" />}
        </div>
      </section>

      {/* ── WHY JR FILMS ── */}
      <section className="bg-white py-20 md:py-28 border-y border-zinc-100">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-start">
            <div className="lg:col-span-4">
              <p className="text-[11px] tracking-[0.22em] uppercase text-[#9e7f2b] font-semibold mb-3">Why JR Films</p>
              <h2 className="text-3xl md:text-4xl font-semibold text-zinc-900 tracking-tight leading-tight">
                What sets us apart.
              </h2>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-0 divide-y divide-zinc-100">
              {[
                { title: 'Established Digital Audience', desc: '100K+ YouTube, 300K+ Instagram, 183K Facebook — verified reach across India.' },
                { title: 'Marathi & Hindi Fluency', desc: 'Native storytelling in both languages, connecting authentically with regional viewers.' },
                { title: 'Full Production In-House', desc: 'Script, shoot, direction, sound, and colour finishing — no outsourcing.' },
                { title: 'Story-Driven Integration', desc: 'Brands woven into organic narratives, not disruptive ads.' },
                { title: 'Multi-Platform Distribution', desc: 'Simultaneous rollout across YouTube, Meta platforms, and OTT digital channels.' },
                { title: 'End-to-End Campaign Delivery', desc: 'Brief to final cut — creative strategy, production, and distribution included.' },
              ].map((r) => (
                <div key={r.title} className="py-6 md:py-5">
                  <h3 className="text-sm font-semibold text-zinc-900 mb-1.5">{r.title}</h3>
                  <p className="text-sm text-zinc-500 leading-relaxed">{r.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="bg-[#0a0a0a] text-white py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="mb-14 pb-8 border-b border-white/10">
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#c9a84c] font-semibold mb-3">Client Stories</p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Brands That Trusted Us</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16">
            {[
              {
                quote: "The audience engagement was genuine and our brand recall shot up among the Maharashtra demographic. Would highly recommend for regional brand campaigns.",
                name: "Priya Deshmukh",
                company: "Marketing Manager, D2C Foods · Pune",
              },
              {
                quote: "JR Films produced our corporate brand film from scratch. The final output looked like a Bollywood production. Delivered on time, within budget.",
                name: "Rahul Mehta",
                company: "Co-Founder, Tech Startup · Mumbai",
              },
              {
                quote: "They made our music video and it crossed 500K views in the first month. Janhavi and her team really understood our vision and elevated it.",
                name: "Siddharth K.",
                company: "Independent Artist · Mumbai",
              },
            ].map((t) => (
              <div key={t.name} className="flex flex-col gap-6">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-3.5 h-3.5 fill-[#c9a84c]" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                </div>
                <p className="text-white/70 text-sm leading-relaxed flex-1">&ldquo;{t.quote}&rdquo;</p>
                <div className="pt-4 border-t border-white/10">
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-white/40">{t.company}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-14 pt-10 border-t border-white/10 text-center">
            <a
              href="https://wa.me/918329270539?text=Hi%20JR%20Films%20India%2C%20I%27d%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20bc5a] text-white text-sm font-semibold px-7 py-3.5 rounded-lg transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Discuss Your Project on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="bg-white py-20 md:py-28 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#9e7f2b] font-semibold mb-4">Get in Touch</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-zinc-900 tracking-tight mb-5 leading-tight">
            Let&apos;s Create Something<br />That Matters.
          </h2>
          <p className="text-zinc-500 text-sm leading-relaxed mb-8 max-w-md mx-auto">
            Whether you&apos;re looking for a production partner or exploring brand collaboration, JR Films is ready to work with you.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/brand-collaborations#enquiry" className="btn-gold px-7 py-3.5 rounded-lg text-sm font-semibold">
              Discuss a Brand Collaboration
            </Link>
            <Link href="/start-a-project" className="btn-outline-dark px-7 py-3.5 rounded-lg text-sm font-medium">
              Start a Production Project
            </Link>
          </div>
          <p className="text-zinc-400 text-xs mt-8">Mumbai, India · jrftunetalkies@gmail.com</p>
        </div>
      </section>

      <Footer />
    </>
  )
}
