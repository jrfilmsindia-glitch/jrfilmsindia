import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ContentRail from '@/components/streaming/ContentRail'
import { createClient } from '@supabase/supabase-js'
import Link from 'next/link'
import type { VideoItem } from '@/components/streaming/ContentCard'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'JR Films India — Film Production & Brand Collaborations',
  description: 'JR Films India is a premium film production house and digital media company. We create films, branded content and digital campaigns for brands across India.',
  openGraph: {
    title: 'JR Films India — Film Production & Brand Collaborations',
    description: 'Stories that connect. Brands that grow. Partner with JR Films India for brand collaborations, film production and digital media campaigns.',
    images: [{ url: '/jrf-logo.png', width: 400, height: 254, alt: 'JR Films India' }],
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

  const films        = byCategory(videos, 'films')
  const seriesAll    = byCategory(videos, 'series')
  const seriesLandscape = deduplicateSeries(seriesAll.filter(v => v.orientation !== 'vertical'))
  const seriesVertical  = deduplicateSeries(seriesAll.filter(v => v.orientation === 'vertical'))
  const shortsAll    = [...byCategory(videos, 'shorts'), ...byCategory(videos, 'reels')]
  const shortsVertical  = shortsAll.filter(v => v.orientation === 'vertical')
  const shortsLandscape = shortsAll.filter(v => v.orientation !== 'vertical')
  const music        = byCategory(videos, 'songs')
  const trending     = [...videos]
    .filter(v => v.orientation !== 'vertical')
    .sort((a, b) => (b.view_count || 0) - (a.view_count || 0))
    .slice(0, 12)

  return (
    <main className="min-h-screen bg-[#0d0d0d]">
      <Navbar />

      {/* ── SECTION 1: Cinematic Hero ── */}
      <CinematicHero />

      {/* ── SECTION 2: Audience Reach ── */}
      <AudienceReachSection />

      {/* ── SECTION 3: Brand Collaborations ── */}
      <BrandCollaborationsSection />

      {/* ── SECTION 4: Production Services ── */}
      <ProductionServicesSection />

      {/* ── SECTION 5: Entertainment Portfolio ── */}
      <section className="py-12 md:py-16 bg-[#0d0d0d]">
        <div className="px-5 md:px-8">
          <div className="max-w-6xl mx-auto mb-8">
            <p className="text-label text-[#c9a84c] mb-3">Our Portfolio</p>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <h2 className="text-cinematic text-white text-fluid-xl">
                Films, Series<br />
                <span className="text-gold-gradient">&amp; More.</span>
              </h2>
              <Link href="/explore"
                className="inline-flex items-center gap-2 btn-outline-gold px-5 py-2.5 rounded-lg text-sm font-semibold self-start md:self-auto">
                View All Content →
              </Link>
            </div>
          </div>

          <div className="space-y-1">
            {trending.length > 0 && (
              <ContentRail title="Trending Now" videos={trending} seeAllHref="/explore" variant="landscape" />
            )}
            {films.length > 0 && (
              <ContentRail title="Films" subtitle="Original short films & feature productions"
                videos={films} seeAllHref="/films" variant="landscape" />
            )}
            {seriesLandscape.length > 0 && (
              <ContentRail title="Series" subtitle="Multi-episode storytelling"
                videos={seriesLandscape} seeAllHref="/series" variant="landscape" />
            )}
            {seriesVertical.length > 0 && (
              <ContentRail title="Vertical Series" videos={seriesVertical} seeAllHref="/series" variant="short" />
            )}
            {shortsVertical.length > 0 && (
              <ContentRail title="Shorts & Reels" subtitle="Quick stories, big impact"
                videos={shortsVertical} seeAllHref="/shorts" variant="short" />
            )}
            {shortsLandscape.length > 0 && (
              <ContentRail title="Short Films" videos={shortsLandscape} seeAllHref="/shorts" variant="landscape" />
            )}
            {music.length > 0 && (
              <ContentRail title="Music Videos" videos={music} seeAllHref="/music" variant="landscape" />
            )}
          </div>
        </div>
      </section>

      {/* ── SECTION 6: Why Work With JR Films ── */}
      <WhyJRFilmsSection />

      {/* ── SECTION 7: Final CTA ── */}
      <FinalCTASection />

      <Footer />
    </main>
  )
}

/* ─── Hero ─────────────────────────────────────────────────────────────── */
function CinematicHero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0d0d0d]">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0d0d0d] via-[#111111] to-[#0a0a0a]" />
        {/* Cinematic gold glow */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[400px] rounded-full bg-[#c9a84c]/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[300px] rounded-full bg-[#c9a84c]/3 blur-[100px] pointer-events-none" />
        {/* Subtle vertical lines — film reel aesthetic */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'repeating-linear-gradient(90deg, #c9a84c 0px, #c9a84c 1px, transparent 1px, transparent 80px)',
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-24 md:pt-40 md:pb-32 w-full">
        <div className="max-w-4xl">
          {/* Label */}
          <p className="text-label text-[#c9a84c] mb-6 flex items-center gap-3">
            <span className="w-8 h-px bg-[#c9a84c]" />
            Film Production · Digital Media · Brand Collaborations
          </p>

          {/* Headline */}
          <h1 className="text-cinematic text-white text-fluid-2xl mb-6 leading-[1.0]">
            Stories That Connect.<br />
            <span className="text-gold-gradient">Brands That Grow.</span>
          </h1>

          {/* Supporting text */}
          <p className="text-zinc-400 text-base md:text-xl leading-relaxed mb-10 max-w-2xl">
            JR Films India brings together creative storytelling, professional film production
            and digital media distribution to create meaningful connections between brands and audiences.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/brand-collaborations"
              className="inline-flex items-center justify-center gap-2 btn-gold px-8 py-4 rounded-xl text-base font-bold shadow-xl shadow-yellow-900/20"
            >
              Partner With Us
              <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
                <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/>
              </svg>
            </Link>
            <Link
              href="/explore"
              className="inline-flex items-center justify-center gap-2 btn-outline-gold px-8 py-4 rounded-xl text-base font-semibold"
            >
              Explore Our Work
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-6 md:left-12 flex items-center gap-3 text-zinc-600">
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-[#c9a84c]/40" />
          <span className="text-xs tracking-widest uppercase rotate-0">Scroll</span>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0d0d0d] to-transparent z-10 pointer-events-none" />
    </section>
  )
}

/* ─── Audience Reach ────────────────────────────────────────────────────── */
function AudienceReachSection() {
  const stats = [
    {
      platform: 'YouTube',
      value: '100K+',
      label: 'Subscribers',
      href: 'https://www.youtube.com/@JR_Films2023',
      color: 'from-red-900/20 to-transparent',
      border: 'border-red-800/20',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7 text-red-500">
          <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      ),
    },
    {
      platform: 'Instagram',
      value: '300K+',
      label: 'Followers',
      href: 'https://www.instagram.com/jrfilms_india',
      color: 'from-purple-900/20 to-transparent',
      border: 'border-purple-800/20',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7 text-pink-500">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
        </svg>
      ),
    },
    {
      platform: 'Facebook',
      value: '300K+',
      label: 'Followers',
      href: 'https://www.facebook.com/share/1G6cE8i68Z/',
      color: 'from-blue-900/20 to-transparent',
      border: 'border-blue-800/20',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7 text-blue-500">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      ),
    },
  ]

  return (
    <section className="relative py-20 md:py-28 overflow-hidden bg-[#111111]">
      <div className="section-divider-gold absolute top-0 inset-x-0" />
      <div className="section-divider-gold absolute bottom-0 inset-x-0" />

      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-label text-[#c9a84c] mb-4">Established Audience</p>
          <h2 className="text-cinematic text-white text-fluid-xl mb-4">
            Reach Real Audiences<br />
            <span className="text-gold-gradient">Across India.</span>
          </h2>
          <p className="text-zinc-500 text-base md:text-lg max-w-xl mx-auto">
            JR Films India creates Marathi and Hindi content with an established
            audience across YouTube, Instagram and Facebook.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((s) => (
            <a
              key={s.platform}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative bg-gradient-to-b ${s.color} border ${s.border} rounded-2xl p-8 text-center hover:border-[#c9a84c]/30 transition-all duration-300 hover:-translate-y-1`}
            >
              <div className="flex justify-center mb-4">{s.icon}</div>
              <p className="text-5xl md:text-6xl font-extrabold text-white mb-1 tracking-tight">{s.value}</p>
              <p className="text-zinc-500 text-sm font-medium mb-1">{s.label}</p>
              <p className="text-[#c9a84c] text-xs font-semibold tracking-wider uppercase">{s.platform}</p>
              <div className="mt-5 flex items-center justify-center gap-1 text-zinc-600 text-xs group-hover:text-[#c9a84c] transition-colors">
                Visit Channel <span className="ml-1">↗</span>
              </div>
            </a>
          ))}
        </div>

        <p className="text-center text-zinc-700 text-xs mt-6">
          Platform-specific subscriber and follower counts. Figures as reported by the channel owner.
        </p>
      </div>
    </section>
  )
}

/* ─── Brand Collaborations ───────────────────────────────────────────────── */
function BrandCollaborationsSection() {
  const offerings = [
    { title: 'Instagram & Facebook Promotions', desc: 'Branded posts, stories and reels reaching an engaged Marathi and Hindi audience.' },
    { title: 'YouTube Integrations & Shorts', desc: 'Sponsored mentions, mid-roll integrations and branded YouTube Shorts.' },
    { title: 'Product Placement in Films & Series', desc: 'Natural product integration within our original films and web series.' },
    { title: 'Sponsored Episodes & Series', desc: 'Full episodes or series produced around your brand message.' },
    { title: 'Regional Brand Campaigns', desc: 'Marathi and Hindi campaigns designed for regional market audiences.' },
    { title: 'Integrated Digital Campaigns', desc: 'Multi-platform campaigns combining social, video and content distribution.' },
  ]

  return (
    <section className="relative py-20 md:py-32 overflow-hidden bg-[#0d0d0d]">
      {/* Gold accent */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full bg-[#c9a84c]/3 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Left: text */}
          <div>
            <p className="text-label text-[#c9a84c] mb-5">Brand Collaborations</p>
            <h2 className="text-cinematic text-white text-fluid-xl mb-6 leading-[1.05]">
              Your Brand.<br />
              Our Stories.<br />
              <span className="text-gold-gradient">A Wider Reach.</span>
            </h2>
            <p className="text-zinc-400 text-base md:text-lg leading-relaxed mb-8">
              We collaborate with brands to create engaging promotional campaigns,
              sponsored entertainment content and product integrations across our
              digital platforms.
            </p>
            <Link
              href="/brand-collaborations"
              className="inline-flex items-center gap-2 btn-gold px-7 py-3.5 rounded-xl text-sm font-bold shadow-lg shadow-yellow-900/20"
            >
              Explore Brand Collaborations →
            </Link>
          </div>

          {/* Right: offering grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {offerings.map((o, i) => (
              <div
                key={o.title}
                className="bg-white/[0.03] border border-white/[0.07] rounded-xl p-5 hover:border-[#c9a84c]/20 hover:bg-[#c9a84c]/3 transition-all duration-200"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="w-6 h-px bg-[#c9a84c] mb-3" />
                <h3 className="text-white text-sm font-semibold mb-2">{o.title}</h3>
                <p className="text-zinc-500 text-xs leading-relaxed">{o.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Production Services ────────────────────────────────────────────────── */
function ProductionServicesSection() {
  const services = [
    'Advertising & Commercial Films',
    'Corporate Videos',
    'Short Films',
    'Web Series',
    'Music Videos',
    'Product Videos',
    'Branded Content',
    'Digital Video Production',
  ]

  return (
    <section className="relative py-20 md:py-32 overflow-hidden bg-[#111111]">
      <div className="section-divider-gold absolute top-0 inset-x-0" />
      <div className="section-divider-gold absolute bottom-0 inset-x-0" />

      {/* Background accent */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[400px] rounded-full bg-[#c9a84c]/3 blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Left: service tags */}
          <div className="order-2 lg:order-1">
            <div className="flex flex-wrap gap-3">
              {services.map((svc) => (
                <span key={svc}
                  className="text-zinc-300 text-sm border border-white/10 px-4 py-2 rounded-full hover:border-[#c9a84c]/40 hover:text-[#c9a84c] transition-all duration-200 cursor-default">
                  {svc}
                </span>
              ))}
            </div>

            <div className="mt-10">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 btn-outline-gold px-7 py-3.5 rounded-xl text-sm font-semibold"
              >
                Explore Production Services →
              </Link>
            </div>
          </div>

          {/* Right: text */}
          <div className="order-1 lg:order-2">
            <p className="text-label text-[#c9a84c] mb-5">Production Services</p>
            <h2 className="text-cinematic text-white text-fluid-xl mb-6 leading-[1.05]">
              From Concept<br />
              <span className="text-gold-gradient">to Screen.</span>
            </h2>
            <p className="text-zinc-400 text-base md:text-lg leading-relaxed">
              JR Films India handles every stage of production — from creative development
              and scripting to filming, editing and final delivery. Professional-quality
              video production for brands and businesses across India.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Why JR Films ───────────────────────────────────────────────────────── */
function WhyJRFilmsSection() {
  const reasons = [
    {
      title: 'Established Digital Audience',
      desc: 'Reach an engaged audience of 100K+ on YouTube and 300K+ each on Instagram and Facebook.',
    },
    {
      title: 'Marathi & Hindi Content',
      desc: 'Deep expertise in creating authentic regional content that resonates with Indian audiences.',
    },
    {
      title: 'Professional Production',
      desc: 'End-to-end production capability from scripting and direction to editing and delivery.',
    },
    {
      title: 'Story-Driven Brand Integration',
      desc: 'We weave brand messages into genuine stories — not just advertisements.',
    },
    {
      title: 'Multi-Platform Distribution',
      desc: 'Your content reaches audiences across YouTube, Instagram, Facebook and digital channels.',
    },
    {
      title: 'Creative Campaign Development',
      desc: 'From concept to campaign — we develop ideas that create real brand impact.',
    },
  ]

  return (
    <section className="relative py-20 md:py-32 overflow-hidden bg-[#0d0d0d]">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-label text-[#c9a84c] mb-4">Why JR Films?</p>
          <h2 className="text-cinematic text-white text-fluid-xl mb-4">
            Why Work With<br />
            <span className="text-gold-gradient">JR Films India?</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <div key={r.title} className="group">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full border border-[#c9a84c]/30 flex items-center justify-center text-[#c9a84c] text-xs font-bold mt-0.5">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-2">{r.title}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed">{r.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Final CTA ──────────────────────────────────────────────────────────── */
function FinalCTASection() {
  return (
    <section className="relative py-24 md:py-36 overflow-hidden bg-[#111111]">
      <div className="section-divider-gold absolute top-0 inset-x-0" />

      {/* Cinematic gold ambient glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[700px] h-[300px] rounded-full bg-[#c9a84c]/6 blur-[120px]" />
      </div>

      <div className="max-w-3xl mx-auto px-6 md:px-12 text-center relative z-10">
        <p className="text-label text-[#c9a84c] mb-6">Get Started</p>
        <h2 className="text-cinematic text-white text-fluid-xl mb-6 leading-[1.05]">
          Let&apos;s Create<br />
          <span className="text-gold-gradient">Something That Matters.</span>
        </h2>
        <p className="text-zinc-400 text-base md:text-lg leading-relaxed mb-10 max-w-xl mx-auto">
          Whether you are looking for a creative production partner or exploring brand collaboration
          opportunities, JR Films is ready to work with you.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/brand-collaborations#enquiry"
            className="inline-flex items-center justify-center gap-2 btn-gold px-8 py-4 rounded-xl text-base font-bold shadow-xl shadow-yellow-900/20"
          >
            Discuss a Brand Collaboration
          </Link>
          <Link
            href="/start-a-project"
            className="inline-flex items-center justify-center gap-2 btn-outline-gold px-8 py-4 rounded-xl text-base font-semibold"
          >
            Start a Production Project
          </Link>
        </div>
        <p className="text-zinc-700 text-xs mt-8">Mumbai, India · jrftunetalkies@gmail.com</p>
      </div>
    </section>
  )
}
