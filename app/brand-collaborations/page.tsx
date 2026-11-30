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
    description: 'Partner with JR Films India to reach 100K+ on YouTube, 300K+ on Instagram, and 300K+ on Facebook through authentic Marathi & Hindi storytelling and digital video production.',
    images: [{ url: '/jrf-logo.png', width: 400, height: 254, alt: 'JR Films India' }],
  },
}

export default function BrandCollaborationsPage() {
  return (
    <main className="min-h-screen bg-[#09090b] text-[#e4e4e7]">
      <Navbar />

      {/* ── 1. PREMIUM HERO SECTION ── */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-[#09090b]">
        {/* Subtle ambient gradient */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full bg-[#c9a84c]/4 blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c]" />
            <span className="text-[11px] tracking-[0.2em] uppercase font-semibold text-[#dfc17b]">
              Brand Partnerships &amp; Media Distribution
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

      {/* ── 2. AUDIENCE REACH & VERIFIED METRICS ── */}
      <section className="py-12 md:py-16 bg-[#0e0e11] border-b border-white/[0.08]">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <p className="text-label text-[#c9a84c] mb-1">Audience Reach</p>
              <h2 className="text-xl md:text-2xl font-semibold text-white tracking-tight">
                Established Digital Community
              </h2>
            </div>
            <p className="text-xs text-zinc-400 max-w-md">
              Platform-specific subscriber and follower counts as reported by business owner.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-4 text-center">
              <p className="text-2xl md:text-3xl font-bold font-mono text-white tracking-tight">100K+</p>
              <p className="text-xs font-semibold text-zinc-300 mt-1">YouTube</p>
              <p className="text-[11px] text-zinc-500">Subscribers</p>
              <a href="https://www.youtube.com/@JR_Films2023" target="_blank" rel="noopener noreferrer" className="text-[11px] text-[#c9a84c] hover:underline block mt-2">
                @JR_Films2023 ↗
              </a>
            </div>

            <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-4 text-center">
              <p className="text-2xl md:text-3xl font-bold font-mono text-white tracking-tight">300K+</p>
              <p className="text-xs font-semibold text-zinc-300 mt-1">Instagram</p>
              <p className="text-[11px] text-zinc-500">Followers</p>
              <a href="https://www.instagram.com/jrfilms_india" target="_blank" rel="noopener noreferrer" className="text-[11px] text-[#c9a84c] hover:underline block mt-2">
                @jrfilms_india ↗
              </a>
            </div>

            <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-4 text-center">
              <p className="text-2xl md:text-3xl font-bold font-mono text-white tracking-tight">300K+</p>
              <p className="text-xs font-semibold text-zinc-300 mt-1">Facebook</p>
              <p className="text-[11px] text-zinc-500">Followers</p>
              <a href="https://www.facebook.com/share/1G6cE8i68Z/" target="_blank" rel="noopener noreferrer" className="text-[11px] text-[#c9a84c] hover:underline block mt-2">
                JR Films India ↗
              </a>
            </div>

            <div className="bg-white/[0.02] border border-[#c9a84c]/20 rounded-xl p-4 text-center bg-gradient-to-b from-[#c9a84c]/5 to-transparent">
              <p className="text-2xl md:text-3xl font-bold font-mono text-[#dfc17b] tracking-tight">100K–500K</p>
              <p className="text-xs font-semibold text-zinc-200 mt-1">Typical Views</p>
              <p className="text-[11px] text-zinc-500">Per Video Release</p>
              <span className="text-[10px] text-zinc-400 block mt-2 font-mono">Owner-Provided</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. MARATHI & HINDI AUDIENCE OPPORTUNITY ── */}
      <section className="py-16 md:py-20 bg-[#09090b]">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <p className="text-label text-[#c9a84c] mb-2">Regional Commercial Advantage</p>
              <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-tight mb-4 leading-tight">
                Why Regional Storytelling<br />
                <span className="text-gold-gradient font-normal italic">Drives High Commercial Value</span>
              </h2>
              <p className="text-zinc-300 text-sm leading-relaxed mb-4">
                India&apos;s digital consumption is led by regional audiences. Viewers in Maharashtra and Hindi-speaking markets deeply value content that reflects their language, daily realities, and cultural touchpoints.
              </p>
              <p className="text-zinc-400 text-xs md:text-sm leading-relaxed mb-6">
                Unlike passive banner ads, story integration builds authentic trust. When your brand appears within our films, web series, and reels, audiences perceive the connection organically, resulting in stronger brand recall and emotional affinity.
              </p>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-[#c9a84c] text-xs font-bold pt-0.5">•</span>
                  <div>
                    <h3 className="text-xs md:text-sm font-semibold text-white">Deep Cultural Trust</h3>
                    <p className="text-xs text-zinc-400">Viewers establish strong emotional loyalty with regional creators and recurring ensemble casts.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-[#c9a84c] text-xs font-bold pt-0.5">•</span>
                  <div>
                    <h3 className="text-xs md:text-sm font-semibold text-white">Multi-Generational Indian Co-Viewing</h3>
                    <p className="text-xs text-zinc-400">Our family drama narratives are co-watched by youth, parents, and family decision-makers.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-[#c9a84c] text-xs font-bold pt-0.5">•</span>
                  <div>
                    <h3 className="text-xs md:text-sm font-semibold text-white">Tier 1 &amp; Tier 2 Purchasing Power</h3>
                    <p className="text-xs text-zinc-400">Direct exposure in Maharashtra&apos;s active consumer markets including Mumbai, Pune, Nashik, and semi-urban hubs.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#121215] border border-white/[0.08] rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-white mb-5 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c]" />
                Primary Audience Market
              </h3>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-medium mb-1.5">
                    <span className="text-zinc-300">Marathi Language Content</span>
                    <span className="text-[#c9a84c] font-mono text-[11px]">Primary Core</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#c9a84c] to-[#dfc17b] rounded-full" style={{ width: '85%' }} />
                  </div>
                  <p className="text-[11px] text-zinc-500 mt-1">Deep penetration across urban &amp; semi-urban Maharashtra</p>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium mb-1.5">
                    <span className="text-zinc-300">Hindi Language Content</span>
                    <span className="text-zinc-400 font-mono text-[11px]">Pan-India Appeal</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-zinc-400 rounded-full" style={{ width: '65%' }} />
                  </div>
                  <p className="text-[11px] text-zinc-500 mt-1">Wide reach across Hindi-speaking states</p>
                </div>

                <div className="pt-4 border-t border-white/[0.06]">
                  <p className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-2">Key Formats</p>
                  <div className="flex flex-wrap gap-1.5">
                    {['Web Series', 'Short Films', 'Vertical Shorts & Reels', 'Music Videos', 'Brand Commercials'].map(tag => (
                      <span key={tag} className="text-[11px] px-2.5 py-1 rounded bg-white/[0.03] border border-white/[0.08] text-zinc-300">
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

      {/* ── 4–8. BRAND COLLABORATION OPPORTUNITIES ── */}
      <section id="opportunities" className="py-16 md:py-20 bg-[#0e0e11] border-y border-white/[0.08]">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="max-w-xl mb-10">
            <p className="text-label text-[#c9a84c] mb-1">Collaboration Formats</p>
            <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-tight">
              Opportunities for Brands &amp; Agencies
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: '📱',
                title: 'Social Media Promotions',
                desc: 'Targeted Instagram and Facebook promotions leveraging 600K+ combined followers. Co-authored reels, promotional posts, and interactive story campaigns.',
                points: ['Co-authored Instagram Reels', 'Facebook video campaigns', 'Creator endorsements & shoutouts'],
              },
              {
                icon: '▶️',
                title: 'YouTube Integrations & Shorts',
                desc: 'Sponsored mid-roll segments, brand mentions, and dedicated YouTube Shorts placed within trending JR Films releases to engage 100K+ subscribers.',
                points: ['60-90s dedicated mid-roll segments', 'Branded YouTube Shorts & community posts', 'Pinned comments & video description links'],
              },
              {
                icon: '🎬',
                title: 'Sponsored Entertainment',
                desc: 'Original episodes or mini-series written and produced around your brand narrative, positioning your product at the core of the story.',
                points: ['Custom episodic web series', 'Branded short films with character integration', '"Presented By" title sponsorships'],
              },
              {
                icon: '📦',
                title: 'Product Placement',
                desc: 'Natural, storyline-driven product placement in original films and series. Seamlessly integrated into daily scenes without feeling like an ad.',
                points: ['In-scene product handling & usage', 'Visual environment placement', 'Natural dialogue mentions'],
              },
              {
                icon: '🚩',
                title: 'Regional Brand Campaigns',
                desc: 'Culturally grounded Marathi and Hindi campaigns designed specifically for regional festivals, localized rollouts, and Maharashtra impact.',
                points: ['Festival campaigns (Ganesh Utsav, Diwali)', 'Colloquial regional copywriting', 'Targeted regional distribution'],
              },
              {
                icon: '🎥',
                title: 'Brand Video Production',
                desc: 'Professional commercial films, corporate profiles, and founder journeys produced for your own digital channels, website, or paid ads.',
                points: ['Digital ad commercials (DVC)', 'Corporate identity & founder films', 'Product launch & showcase assets'],
              },
            ].map(item => (
              <div key={item.title} className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-[#c9a84c]/30 transition-all">
                <div className="text-xl mb-3">{item.icon}</div>
                <h3 className="text-sm font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed mb-4">{item.desc}</p>
                <ul className="text-[11px] text-zinc-500 space-y-1 pt-3 border-t border-white/[0.05]">
                  {item.points.map(pt => (
                    <li key={pt}>• {pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 9. AUTHENTIC PRODUCTION SHOWCASE ── */}
      <section className="py-16 md:py-20 bg-[#09090b]">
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

      {/* ── 10. DEDICATED BRAND ENQUIRY FORM ── */}
      <section id="enquiry" className="py-16 md:py-24 bg-[#0e0e11] border-t border-white/[0.08]">
        <div className="max-w-4xl mx-auto px-6 md:px-10">
          <div className="text-center mb-10">
            <p className="text-label text-[#c9a84c] mb-1">Partner With Us</p>
            <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-tight mb-2">
              Brand Partnership Enquiry
            </h2>
            <p className="text-xs md:text-sm text-zinc-400 max-w-lg mx-auto">
              Tell us about your brand, campaign goals, and timeline. Our commercial desk will review and connect with you directly.
            </p>
          </div>

          <BrandEnquiryForm />
        </div>
      </section>

      {/* ── 11. DIRECT PARTNERSHIP DESK ── */}
      <section className="py-12 bg-[#09090b] border-t border-white/[0.06]">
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
