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

  // Feature authentic productions for hero backdrop & preview
  const patharakha = videos.find(v => v.title.toLowerCase().includes('patharakha') || v.series_name?.toLowerCase().includes('patharakha'))
  const heroBackdrop = patharakha?.thumbnail_url || videos[0]?.thumbnail_url || 'https://i.ytimg.com/vi/AyFAeuL9QRs/maxresdefault.jpg'

  const films = byCategory(videos, 'films')
  const seriesAll = byCategory(videos, 'series')
  const seriesLandscape = deduplicateSeries(seriesAll.filter(v => v.orientation !== 'vertical'))
  const seriesVertical = deduplicateSeries(seriesAll.filter(v => v.orientation === 'vertical'))
  const shortsAll = [...byCategory(videos, 'shorts'), ...byCategory(videos, 'reels')]
  const shortsVertical = shortsAll.filter(v => v.orientation === 'vertical')
  const shortsLandscape = shortsAll.filter(v => v.orientation !== 'vertical')
  const music = byCategory(videos, 'songs')
  const trending = [...videos]
    .filter(v => v.orientation !== 'vertical')
    .sort((a, b) => (b.view_count || 0) - (a.view_count || 0))
    .slice(0, 12)

  return (
    <main className="min-h-screen bg-[#09090b] text-[#e4e4e7]">
      <Navbar />

      {/* ── SECTION 1: Cinematic Hero with Authentic Production Backdrop ── */}
      <section className="relative min-h-[85vh] md:min-h-[90vh] flex items-center overflow-hidden">
        {/* Authentic film still backdrop with cinematic dark grading */}
        <div className="absolute inset-0 z-0">
          <Image
            src={heroBackdrop}
            alt="JR Films India Production Still"
            fill
            priority
            className="object-cover object-center scale-[1.02] filter brightness-[0.38] contrast-[1.12]"
            sizes="100vw"
          />
          {/* Subtle multi-layer gradient vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/75 to-[#09090b]/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#09090b] via-[#09090b]/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 pt-28 pb-20 md:pt-36 md:pb-28 w-full">
          <div className="max-w-2xl">
            {/* Editorial Eyebrow */}
            <div className="inline-flex items-center gap-2 mb-5">
              <span className="w-2 h-2 rounded-full bg-[#c9a84c]" />
              <span className="text-[11px] md:text-xs tracking-[0.22em] uppercase font-semibold text-[#dfc17b]">
                Film Production · Digital Media · Brand Collaborations
              </span>
            </div>

            {/* Headline — Scaled to refined, balanced proportions */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-semibold text-white tracking-tight leading-[1.12] mb-5">
              Stories That Connect.<br />
              <span className="text-gold-gradient font-normal italic">Brands That Grow.</span>
            </h1>

            {/* Supporting Text */}
            <p className="text-zinc-300 text-sm md:text-base leading-relaxed mb-8 max-w-xl">
              JR Films India brings together creative storytelling, professional film production and digital media distribution to create meaningful connections between brands and audiences.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href="/brand-collaborations"
                className="btn-gold px-6 py-3 rounded-lg text-xs md:text-sm font-semibold inline-flex items-center gap-2 shadow-lg"
              >
                Partner With Us
                <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5">
                  <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/>
                </svg>
              </Link>
              <Link
                href="/our-work"
                className="btn-outline-gold px-6 py-3 rounded-lg text-xs md:text-sm font-medium inline-flex items-center gap-2"
              >
                Explore Our Work
              </Link>
            </div>

            {/* Location & authentic tag */}
            <div className="mt-10 pt-6 border-t border-white/10 flex items-center gap-4 text-xs text-zinc-400">
              <span>Mumbai, India</span>
              <span className="w-1 h-1 rounded-full bg-zinc-600" />
              <span>Original Marathi &amp; Hindi Content</span>
              <span className="w-1 h-1 rounded-full bg-zinc-600" />
              <span>700K+ Combined Community</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: Audience Reach (Refined Minimalist Bar) ── */}
      <section className="border-y border-white/[0.08] bg-[#0e0e11] py-10 md:py-14">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 pb-6 border-b border-white/[0.06]">
            <div>
              <p className="text-label text-[#c9a84c] mb-1">Established Reach</p>
              <h2 className="text-xl md:text-2xl font-semibold text-white tracking-tight">
                Authentic Community Across India
              </h2>
            </div>
            <p className="text-xs text-zinc-400 max-w-md">
              Platform-specific subscriber and follower counts as provided by the business owner. Typical video releases achieve 100K–500K views.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
            {/* YouTube */}
            <div className="flex items-start justify-between p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]">
              <div>
                <p className="text-2xl md:text-3xl font-bold font-mono text-white tracking-tight">100K+</p>
                <p className="text-xs font-medium text-zinc-300 mt-1">YouTube Subscribers</p>
                <p className="text-[11px] text-zinc-500 mt-0.5">@JR_Films2023</p>
              </div>
              <a
                href="https://www.youtube.com/@JR_Films2023"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#c9a84c] hover:underline font-medium"
              >
                Channel ↗
              </a>
            </div>

            {/* Instagram */}
            <div className="flex items-start justify-between p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]">
              <div>
                <p className="text-2xl md:text-3xl font-bold font-mono text-white tracking-tight">300K+</p>
                <p className="text-xs font-medium text-zinc-300 mt-1">Instagram Followers</p>
                <p className="text-[11px] text-zinc-500 mt-0.5">@jrfilms_india</p>
              </div>
              <a
                href="https://www.instagram.com/jrfilms_india"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#c9a84c] hover:underline font-medium"
              >
                Profile ↗
              </a>
            </div>

            {/* Facebook */}
            <div className="flex items-start justify-between p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]">
              <div>
                <p className="text-2xl md:text-3xl font-bold font-mono text-white tracking-tight">300K+</p>
                <p className="text-xs font-medium text-zinc-300 mt-1">Facebook Followers</p>
                <p className="text-[11px] text-zinc-500 mt-0.5">JR Films India</p>
              </div>
              <a
                href="https://www.facebook.com/share/1G6cE8i68Z/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#c9a84c] hover:underline font-medium"
              >
                Page ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: Brand Collaborations (Editorial Two-Column) ── */}
      <section className="py-16 md:py-24 bg-[#09090b]">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Narrative */}
            <div className="lg:col-span-5">
              <p className="text-label text-[#c9a84c] mb-2">Commercial Partnerships</p>
              <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-tight mb-4 leading-tight">
                Your Brand. Our Stories.<br />
                <span className="text-gold-gradient font-normal italic">A Wider Reach.</span>
              </h2>
              <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                We collaborate with brands to create engaging promotional campaigns, sponsored entertainment content and product integrations across our digital platforms.
              </p>
              <Link
                href="/brand-collaborations"
                className="btn-gold px-6 py-2.5 rounded-lg text-xs md:text-sm font-semibold inline-flex items-center gap-2"
              >
                Explore Brand Collaborations →
              </Link>
            </div>

            {/* Right Offerings List */}
            <div className="lg:col-span-7 divide-y divide-white/[0.06]">
              {[
                { title: 'Instagram and Facebook Promotions', desc: 'Promotional reels, sponsored posts, and story campaigns reaching an engaged regional demographic.' },
                { title: 'YouTube Integrations and Shorts', desc: 'Mid-roll integrations, brand mentions, and dedicated short-form video hooks on our channel.' },
                { title: 'Product Placement in Films and Web Series', desc: 'Natural, storyline-driven product placement within authentic character narratives.' },
                { title: 'Sponsored Episodes and Series', desc: 'Custom episodic storylines conceptually written around your brand message.' },
                { title: 'Regional Brand Campaigns', desc: 'Culturally grounded Marathi and Hindi campaigns designed for tier-1 & tier-2 regional impact.' },
                { title: 'Integrated Digital Campaigns', desc: 'End-to-end multi-platform video packages spanning social, long-form, and digital distribution.' },
              ].map((item, idx) => (
                <div key={item.title} className="py-4 first:pt-0 last:pb-0 flex items-start gap-4">
                  <span className="text-xs font-mono font-bold text-[#c9a84c] w-6 pt-0.5">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-white mb-1">{item.title}</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 4: Production Services (Sleek Capabilities) ── */}
      <section className="py-16 md:py-24 bg-[#0e0e11] border-y border-white/[0.08]">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-label text-[#c9a84c] mb-1">Production Capabilities</p>
              <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">
                From Concept to Screen
              </h2>
            </div>
            <Link href="/services" className="text-xs text-[#c9a84c] hover:underline font-medium">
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
                className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-[#c9a84c]/30 transition-all duration-200"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[#c9a84c] mb-3" />
                <h3 className="text-sm font-semibold text-white mb-1">{svc.name}</h3>
                <p className="text-[11px] text-zinc-500 leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 5: Entertainment Portfolio ── */}
      <section className="py-16 md:py-20 bg-[#09090b]">
        <div className="max-w-6xl mx-auto px-6 md:px-10 mb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-label text-[#c9a84c] mb-1">Our Portfolio</p>
              <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">
                Original Productions
              </h2>
            </div>
            <Link href="/our-work" className="btn-outline-gold px-4 py-2 rounded-lg text-xs font-medium">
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

      {/* ── SECTION 6: Why Work With JR Films? (Refined 3-Col Layout) ── */}
      <section className="py-16 md:py-24 bg-[#0e0e11] border-y border-white/[0.08]">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-label text-[#c9a84c] mb-1">Why JR Films</p>
            <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">
              Why Work With JR Films India?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Established Digital Audience', desc: 'Direct engagement with 100K+ YouTube subscribers, 300K+ Instagram followers, and 300K+ Facebook followers across India.' },
              { title: 'Marathi and Hindi Content Capabilities', desc: 'Native storytelling fluency in Marathi and Hindi, connecting authentically with high-intent regional and pan-India viewers.' },
              { title: 'Professional Production Expertise', desc: 'Full in-house execution capability covering script development, cinematography, direction, sound, and color finishing.' },
              { title: 'Story-Driven Brand Integration', desc: 'We weave your brand into organic character journeys and episodic narratives rather than disruptive advertisements.' },
              { title: 'Multi-Platform Distribution', desc: 'Simultaneous distribution across YouTube, Meta platforms, and dedicated digital channels for maximum visibility.' },
              { title: 'Creative Campaign Development', desc: 'Strategic ideation from brief to final cut, delivering polished video assets that support your commercial objectives.' },
            ].map((r, i) => (
              <div key={r.title} className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                <div className="text-xs font-mono font-bold text-[#c9a84c] mb-2">
                  0{i + 1}
                </div>
                <h3 className="text-sm font-semibold text-white mb-2">{r.title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 7: Final CTA ── */}
      <section className="py-20 md:py-28 bg-[#09090b] text-center">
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
  )
}
