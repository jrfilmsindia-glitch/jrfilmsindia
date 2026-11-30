import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import BrandEnquiryForm from '@/components/brand/BrandEnquiryForm'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Brand Collaborations & Sponsorships | JR Films India',
  description: 'Connect your brand with stories people love. JR Films India partners with national and regional brands for sponsored entertainment, social media campaigns, product placements and high-impact digital promotions.',
  openGraph: {
    title: 'Brand Collaborations & Sponsorships | JR Films India',
    description: 'Partner with JR Films India to reach 100K+ on YouTube, 300K+ on Instagram, and 183K on Facebook through authentic Marathi & Hindi storytelling and digital video production.',
    images: [{ url: '/jrf-logo.png', width: 400, height: 254, alt: 'JR Films India' }],
  },
}

export default function BrandCollaborationsPage() {
  return (
    <main className="min-h-screen bg-[#09090b]">
      <Navbar />

      {/* ── 1. PREMIUM HERO SECTION (CINEMATIC DARK) ── */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-gradient-to-b from-[#09090b] via-[#111114] to-[#09090b]">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full bg-[#c9a84c]/6 blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c]" />
            <span className="text-[11px] tracking-[0.2em] uppercase font-semibold text-[#dfc17b]">
              Brand Partnerships &amp; Digital Media
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-tight leading-[1.15] mb-5">
            Connect Your Brand With<br />
            <span className="text-gold-gradient font-normal italic">Stories People Love.</span>
          </h1>

          <p className="text-zinc-300 text-sm md:text-base max-w-2xl mx-auto leading-relaxed mb-8">
            JR Films India partners with brands to create meaningful connections through Marathi and Hindi entertainment, digital promotions and professional video production.
          </p>

          <div className="flex flex-wrap gap-3 justify-center items-center">
            <a
              href="#enquiry"
              className="btn-gold px-6 py-3 rounded-lg text-xs md:text-sm font-semibold inline-flex items-center gap-2 shadow-md"
            >
              Discuss a Brand Collaboration
              <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5">
                <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/>
              </svg>
            </a>
            <a
              href="#opportunities"
              className="btn-outline-gold px-6 py-3 rounded-lg text-xs md:text-sm font-medium"
            >
              Explore Formats
            </a>
          </div>
        </div>

        <div className="section-divider-gold absolute bottom-0 inset-x-0" />
      </section>

      {/* ── 2. AUDIENCE REACH & VERIFIED METRICS (BRIGHT / LIGHT SECTION) ── */}
      <section className="bg-[#f8f7f4] text-[#18181b] py-14 md:py-18 border-b border-[#e8e6e1]">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <p className="text-label-dark mb-1">Audience Reach</p>
              <h2 className="text-xl md:text-2xl font-semibold text-[#18181b] tracking-tight">
                Established Digital Community
              </h2>
            </div>
            <p className="text-xs text-[#52525b] max-w-md">
              Platform-specific subscriber and follower counts as reported by business owner.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* YouTube */}
            <div className="bg-white border border-[#e8e6e1] rounded-2xl p-5 text-center shadow-sm hover:border-[#c9a84c] transition-all group">
              <div className="w-9 h-9 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform">
                <svg className="w-5 h-5 fill-[#FF0000]" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </div>
              <p className="text-2xl md:text-3xl font-bold font-mono text-[#18181b] tracking-tight">100K+</p>
              <div className="flex items-center justify-center gap-1 mt-1">
                <span className="text-xs font-bold text-[#18181b]">YouTube</span>
                <svg className="w-3.5 h-3.5 text-blue-500 fill-current" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <p className="text-[11px] text-[#71717a]">Subscribers</p>
              <a href="https://www.youtube.com/@JR_Films2023" target="_blank" rel="noopener noreferrer" className="text-[11px] text-[#9e7f2b] hover:underline block mt-2 font-medium">
                @JR_Films2023 ↗
              </a>
            </div>

            {/* Instagram */}
            <div className="bg-white border border-[#e8e6e1] rounded-2xl p-5 text-center shadow-sm hover:border-[#c9a84c] transition-all group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform shadow-sm">
                <svg className="w-4.5 h-4.5 fill-white" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
                </svg>
              </div>
              <p className="text-2xl md:text-3xl font-bold font-mono text-[#18181b] tracking-tight">300K+</p>
              <div className="flex items-center justify-center gap-1 mt-1">
                <span className="text-xs font-bold text-[#18181b]">Instagram</span>
                <svg className="w-3.5 h-3.5 text-blue-500 fill-current" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <p className="text-[11px] text-[#71717a]">Followers</p>
              <a href="https://www.instagram.com/jrfilms_india" target="_blank" rel="noopener noreferrer" className="text-[11px] text-[#9e7f2b] hover:underline block mt-2 font-medium">
                @jrfilms_india ↗
              </a>
            </div>

            {/* Facebook */}
            <div className="bg-white border border-[#e8e6e1] rounded-2xl p-5 text-center shadow-sm hover:border-[#c9a84c] transition-all group">
              <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform">
                <svg className="w-5 h-5 fill-[#1877F2]" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </div>
              <p className="text-2xl md:text-3xl font-bold font-mono text-[#18181b] tracking-tight">183K</p>
              <div className="flex items-center justify-center gap-1 mt-1">
                <span className="text-xs font-bold text-[#18181b]">Facebook</span>
                <svg className="w-3.5 h-3.5 text-blue-500 fill-current" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <p className="text-[11px] text-[#71717a]">Followers</p>
              <a href="https://www.facebook.com/justrealfilms/followers/" target="_blank" rel="noopener noreferrer" className="text-[11px] text-[#9e7f2b] hover:underline block mt-2 font-medium">
                @justrealfilms ↗
              </a>
            </div>

            {/* Typical Views */}
            <div className="bg-white border border-[#c9a84c]/40 rounded-2xl p-5 text-center shadow-sm hover:border-[#c9a84c] transition-all">
              <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center mx-auto mb-3">
                <span className="text-base">🎬</span>
              </div>
              <p className="text-2xl md:text-3xl font-bold font-mono text-[#9e7f2b] tracking-tight">100K–500K</p>
              <p className="text-xs font-bold text-[#18181b] mt-1">Typical Views</p>
              <p className="text-[11px] text-[#71717a]">Per Video Release</p>
              <span className="text-[10px] text-[#9e7f2b] bg-amber-50 px-2 py-0.5 rounded border border-amber-200 inline-block mt-2 font-mono">Owner-Provided</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. MARATHI & HINDI AUDIENCE OPPORTUNITY (CRISP WHITE SECTION) ── */}
      <section className="bg-white text-[#18181b] py-16 md:py-20 border-b border-[#e8e6e1]">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <p className="text-label-dark mb-1">Regional Commercial Advantage</p>
              <h2 className="text-2xl md:text-3xl font-semibold text-[#18181b] tracking-tight mb-4 leading-tight">
                Why Regional Storytelling<br />
                <span className="text-gold-gradient-dark font-normal italic">Drives High Commercial Value</span>
              </h2>
              <p className="text-[#52525b] text-sm leading-relaxed mb-4">
                India&apos;s digital consumption is led by regional audiences. Viewers in Maharashtra and Hindi-speaking markets deeply value content that reflects their language, daily realities, and cultural touchpoints.
              </p>
              <p className="text-[#52525b] text-xs md:text-sm leading-relaxed mb-6">
                Unlike passive banner ads, story integration builds authentic trust. When your brand appears within our films, web series, and reels, audiences perceive the connection organically, resulting in stronger brand recall and emotional affinity.
              </p>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-[#9e7f2b] text-xs font-bold pt-0.5">•</span>
                  <div>
                    <h3 className="text-xs md:text-sm font-semibold text-[#18181b]">Deep Cultural Trust</h3>
                    <p className="text-xs text-[#71717a]">Viewers establish strong emotional loyalty with regional creators and recurring ensemble casts.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-[#9e7f2b] text-xs font-bold pt-0.5">•</span>
                  <div>
                    <h3 className="text-xs md:text-sm font-semibold text-[#18181b]">Multi-Generational Indian Co-Viewing</h3>
                    <p className="text-xs text-[#71717a]">Our family drama narratives are co-watched by youth, parents, and family decision-makers.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-[#9e7f2b] text-xs font-bold pt-0.5">•</span>
                  <div>
                    <h3 className="text-xs md:text-sm font-semibold text-[#18181b]">Tier 1 &amp; Tier 2 Purchasing Power</h3>
                    <p className="text-xs text-[#71717a]">Direct exposure in Maharashtra&apos;s active consumer markets including Mumbai, Pune, Nashik, and semi-urban hubs.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#f8f7f4] border border-[#e8e6e1] rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-[#18181b] mb-5 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#9e7f2b]" />
                Primary Audience Market
              </h3>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-medium mb-1.5">
                    <span className="text-[#18181b]">Marathi Language Content</span>
                    <span className="text-[#9e7f2b] font-mono text-[11px]">Primary Core</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#e8e6e1] rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#9e7f2b] to-[#c9a84c] rounded-full" style={{ width: '85%' }} />
                  </div>
                  <p className="text-[11px] text-[#71717a] mt-1">Deep penetration across urban &amp; semi-urban Maharashtra</p>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium mb-1.5">
                    <span className="text-[#18181b]">Hindi Language Content</span>
                    <span className="text-[#71717a] font-mono text-[11px]">Pan-India Appeal</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#e8e6e1] rounded-full overflow-hidden">
                    <div className="h-full bg-[#71717a] rounded-full" style={{ width: '65%' }} />
                  </div>
                  <p className="text-[11px] text-[#71717a] mt-1">Wide reach across Hindi-speaking states</p>
                </div>

                <div className="pt-4 border-t border-[#e8e6e1]">
                  <p className="text-[11px] uppercase tracking-wider text-[#71717a] font-semibold mb-2">Key Formats</p>
                  <div className="flex flex-wrap gap-1.5">
                    {['Web Series', 'Short Films', 'Vertical Shorts & Reels', 'Music Videos', 'Brand Commercials'].map(tag => (
                      <span key={tag} className="text-[11px] px-2.5 py-1 rounded bg-white border border-[#e8e6e1] text-[#18181b]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4–8. BRAND COLLABORATION OPPORTUNITIES (LIGHT SECTION) ── */}
      <section id="opportunities" className="bg-[#f8f7f4] text-[#18181b] py-16 md:py-20 border-b border-[#e8e6e1]">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="max-w-xl mb-10">
            <p className="text-label-dark mb-1">Collaboration Formats</p>
            <h2 className="text-2xl md:text-3xl font-semibold text-[#18181b] tracking-tight">
              Opportunities for Brands &amp; Agencies
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: '📱',
                title: 'Instagram & Facebook Promotions',
                desc: 'Targeted promotions leveraging 480K+ combined Meta followers. Co-authored reels, promotional posts, and interactive story campaigns.',
                points: ['Co-authored Instagram Reels', 'Facebook video campaigns', 'High-intent regional reach'],
              },
              {
                icon: '▶️',
                title: 'YouTube Integrations & Shorts',
                desc: 'Sponsored mid-roll segments, brand mentions, and dedicated YouTube Shorts placed within trending JR Films releases to engage 100K+ subscribers.',
                points: ['60–90s mid-roll segments', 'Branded YouTube Shorts', 'Pinned comments & links'],
              },
              {
                icon: '🎬',
                title: 'Sponsored Entertainment Content',
                desc: 'Original story-driven films and branded entertainment written around your core message without feeling like an intrusive ad.',
                points: ['Branded short films', 'Organic message integration', 'High emotional affinity'],
              },
              {
                icon: '📦',
                title: 'Product Placement in Films & Series',
                desc: 'Natural, storyline-driven product placement in original films and series. Seamlessly integrated into daily scenes and character interactions.',
                points: ['In-scene product handling', 'Visual set placement', 'Organic script references'],
              },
              {
                icon: '📺',
                title: 'Sponsored Episodes & Series',
                desc: 'Custom episodic storylines or "Presented By" title sponsorships for full web series seasons with maximum brand recall.',
                points: ['Title season sponsorship', 'Dedicated episode arcs', 'Co-branded opening titles'],
              },
              {
                icon: '🚩',
                title: 'Marathi & Hindi Regional Campaigns',
                desc: 'Culturally grounded campaigns designed specifically for regional festivals, localized product launches, and tier-1/tier-2 Maharashtra impact.',
                points: ['Festival campaigns (Ganesh Utsav, Diwali)', 'Colloquial Marathi & Hindi copy', 'Targeted regional distribution'],
              },
              {
                icon: '🔄',
                title: 'Integrated Brand Campaigns',
                desc: 'Comprehensive multi-platform packages coordinating YouTube, Instagram, Facebook, and PR distribution for unified brand impact.',
                points: ['Multi-platform rollout', 'Cross-channel narrative arc', 'Synchronized release timing'],
              },
              {
                icon: '🎥',
                title: 'Video Production for Brands',
                desc: 'Professional commercial films, corporate profiles, and founder journeys produced for your own digital channels, website, or paid ads.',
                points: ['Digital commercial ads (DVC)', 'Corporate & founder films', 'Product launch & showcase assets'],
              },
            ].map(item => (
              <div key={item.title} className="p-5 rounded-xl bg-white border border-[#e8e6e1] shadow-sm hover:border-[#c9a84c] transition-all flex flex-col justify-between">
                <div>
                  <div className="text-xl mb-3">{item.icon}</div>
                  <h3 className="text-sm font-semibold text-[#18181b] mb-2">{item.title}</h3>
                  <p className="text-xs text-[#52525b] leading-relaxed mb-4">{item.desc}</p>
                </div>
                <ul className="text-[11px] text-[#71717a] space-y-1 pt-3 border-t border-[#e8e6e1]">
                  {item.points.map(pt => (
                    <li key={pt}>• {pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 9. AUTHENTIC PRODUCTION SHOWCASE (CINEMATIC DARK FOR VIDEO CONTRAST) ── */}
      <section className="py-16 md:py-20 bg-[#09090b] text-white">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="max-w-xl mb-10">
            <p className="text-label text-[#c9a84c] mb-1">Production Execution</p>
            <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">
              Authentic Storytelling Showcase
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            <div className="p-5 rounded-xl bg-[#121215] border border-white/[0.06]">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#c9a84c] mb-2 block">Original Drama</span>
              <h3 className="text-sm font-semibold text-white mb-1.5">Family &amp; Emotional Series</h3>
              <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                Productions like <em>Patharakha</em> demonstrate deep character writing and sustained audience co-viewing across episodes.
              </p>
              <Link href="/series" className="text-xs text-[#c9a84c] hover:underline font-medium">
                View Series →
              </Link>
            </div>

            <div className="p-5 rounded-xl bg-[#121215] border border-white/[0.06]">
              <span className="text-[10px] font-mono uppercase tracking-wider text-purple-400 mb-2 block">Suspense &amp; Horror</span>
              <h3 className="text-sm font-semibold text-white mb-1.5">Genre &amp; Youth Series</h3>
              <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                Series like <em>School Ghost</em> capture immense youth curiosity, atmospheric lighting, and high social buzz.
              </p>
              <Link href="/films" className="text-xs text-purple-400 hover:underline font-medium">
                View Genre Work →
              </Link>
            </div>

            <div className="p-5 rounded-xl bg-[#121215] border border-white/[0.06]">
              <span className="text-[10px] font-mono uppercase tracking-wider text-pink-400 mb-2 block">Music &amp; Commercial</span>
              <h3 className="text-sm font-semibold text-white mb-1.5">Music Videos &amp; Promos</h3>
              <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                Vibrant choreography, creative cinematography, and rhythm-driven editing designed for replay value.
              </p>
              <Link href="/music" className="text-xs text-pink-400 hover:underline font-medium">
                View Music Videos →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 10. DEDICATED BRAND ENQUIRY FORM (CRISP LIGHT/CONTRAST) ── */}
      <section id="enquiry" className="py-16 md:py-24 bg-[#f8f7f4] border-t border-[#e8e6e1]">
        <div className="max-w-4xl mx-auto px-6 md:px-10">
          <div className="text-center mb-10">
            <p className="text-label-dark mb-1">Partner With Us</p>
            <h2 className="text-2xl md:text-3xl font-semibold text-[#18181b] tracking-tight mb-2">
              Brand Partnership Enquiry
            </h2>
            <p className="text-xs md:text-sm text-[#52525b] max-w-lg mx-auto">
              Tell us about your brand, campaign goals, and timeline. Our commercial desk will review and connect with you directly.
            </p>
          </div>

          <BrandEnquiryForm />
        </div>
      </section>

      {/* ── 11. DIRECT PARTNERSHIP DESK ── */}
      <section className="py-12 bg-[#09090b] border-t border-white/[0.06] text-white">
        <div className="max-w-5xl mx-auto px-6 md:px-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
            <div>
              <p className="text-[11px] font-mono text-[#c9a84c] uppercase tracking-wider mb-1">Commercial Partnerships Desk</p>
              <h3 className="text-base font-semibold text-white">Prefer to email your pitch or agency brief directly?</h3>
              <p className="text-xs text-zinc-400 mt-1">Reach our team in Mumbai at jrftunetalkies@gmail.com</p>
            </div>
            <a
              href="mailto:jrftunetalkies@gmail.com?subject=Brand%20Partnership%20Enquiry%20-%20JR%20Films%20India"
              className="btn-gold px-5 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap"
            >
              Email Partnership Desk →
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
