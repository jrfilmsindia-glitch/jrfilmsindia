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
    <main className="min-h-screen bg-[#0d0d0d] text-white">
      <Navbar />

      {/* ── 1. PREMIUM HERO SECTION ── */}
      <section className="relative pt-32 pb-20 md:pt-44 md:pb-28 overflow-hidden bg-[#0d0d0d]">
        {/* Cinematic ambient glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-[#c9a84c]/5 blur-[140px] pointer-events-none" />
        
        {/* Subtle film grain texture line */}
        <div className="absolute inset-0 opacity-[0.025]" style={{
          backgroundImage: 'repeating-linear-gradient(90deg, #c9a84c 0px, #c9a84c 1px, transparent 1px, transparent 90px)',
        }} />

        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <p className="text-label text-[#c9a84c] mb-6 flex items-center justify-center gap-3">
            <span className="w-8 h-px bg-[#c9a84c]" />
            Brand Partnerships · Media Distribution · Sponsored Entertainment
            <span className="w-8 h-px bg-[#c9a84c]" />
          </p>

          <h1 className="text-cinematic text-white text-fluid-2xl mb-8 leading-[1.02]">
            Connect Your Brand With<br />
            <span className="text-gold-gradient">Stories People Love.</span>
          </h1>

          <p className="text-zinc-300 text-base md:text-xl max-w-3xl mx-auto leading-relaxed mb-10">
            JR Films India partners with brands to create meaningful connections through Marathi and Hindi entertainment, digital promotions and professional video production.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#enquiry"
              className="btn-gold px-8 py-4 rounded-xl text-base font-bold shadow-xl shadow-yellow-900/20 inline-flex items-center gap-2"
            >
              Discuss a Brand Collaboration
              <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
                <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/>
              </svg>
            </a>
            <a
              href="#opportunities"
              className="btn-outline-gold px-8 py-4 rounded-xl text-base font-semibold"
            >
              Explore Collaboration Formats
            </a>
          </div>
        </div>

        <div className="section-divider-gold absolute bottom-0 inset-x-0" />
      </section>

      {/* ── 2. AUDIENCE REACH & VERIFIED METRICS ── */}
      <section className="py-16 md:py-24 bg-[#111111] relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-label text-[#c9a84c] mb-3">Audience Presence</p>
            <h2 className="text-cinematic text-white text-fluid-xl mb-4">
              Real Digital Reach Across Key Platforms
            </h2>
            <p className="text-zinc-400 text-sm md:text-base max-w-2xl mx-auto">
              Our community turns to JR Films for relatable storytelling and high-impact regional video entertainment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-[#161616] border border-white/[0.08] rounded-2xl p-6 text-center hover:border-[#c9a84c]/30 transition-all">
              <p className="text-4xl md:text-5xl font-extrabold text-white mb-2 tracking-tight">100K+</p>
              <p className="text-sm font-semibold text-zinc-300">YouTube Subscribers</p>
              <p className="text-xs text-red-500 font-medium mt-1">@JR_Films2023</p>
              <a
                href="https://www.youtube.com/@JR_Films2023"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-[#c9a84c] mt-4 hover:underline"
              >
                Official Channel ↗
              </a>
            </div>

            <div className="bg-[#161616] border border-white/[0.08] rounded-2xl p-6 text-center hover:border-[#c9a84c]/30 transition-all">
              <p className="text-4xl md:text-5xl font-extrabold text-white mb-2 tracking-tight">300K+</p>
              <p className="text-sm font-semibold text-zinc-300">Instagram Followers</p>
              <p className="text-xs text-pink-500 font-medium mt-1">@jrfilms_india</p>
              <a
                href="https://www.instagram.com/jrfilms_india"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-[#c9a84c] mt-4 hover:underline"
              >
                Official Profile ↗
              </a>
            </div>

            <div className="bg-[#161616] border border-white/[0.08] rounded-2xl p-6 text-center hover:border-[#c9a84c]/30 transition-all">
              <p className="text-4xl md:text-5xl font-extrabold text-white mb-2 tracking-tight">300K+</p>
              <p className="text-sm font-semibold text-zinc-300">Facebook Followers</p>
              <p className="text-xs text-blue-500 font-medium mt-1">JR Films India</p>
              <a
                href="https://www.facebook.com/share/1G6cE8i68Z/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-[#c9a84c] mt-4 hover:underline"
              >
                Official Page ↗
              </a>
            </div>

            <div className="bg-[#161616] border border-[#c9a84c]/20 rounded-2xl p-6 text-center bg-gradient-to-b from-[#c9a84c]/5 to-transparent">
              <p className="text-4xl md:text-5xl font-extrabold text-[#c9a84c] mb-2 tracking-tight">100K–500K</p>
              <p className="text-sm font-semibold text-zinc-200">Typical Video Views</p>
              <p className="text-xs text-zinc-500 font-medium mt-1">Average per release</p>
              <p className="text-[11px] text-zinc-400 mt-4 leading-relaxed">
                As reported by business owner based on active releases
              </p>
            </div>
          </div>

          <p className="text-center text-zinc-500 text-xs">
            * Note: Platform-specific subscriber and follower counts as provided by the business owner. Figures reflect dedicated community followings on respective platforms.
          </p>
        </div>
      </section>

      {/* ── 3. MARATHI & HINDI AUDIENCE OPPORTUNITY ── */}
      <section className="py-20 md:py-28 bg-[#0d0d0d] relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <p className="text-label text-[#c9a84c] mb-4">The Regional Market Advantage</p>
              <h2 className="text-cinematic text-white text-fluid-xl mb-6 leading-[1.05]">
                Why Regional Storytelling<br />
                <span className="text-gold-gradient">Drives Commercial Value</span>
              </h2>
              <p className="text-zinc-300 text-base leading-relaxed mb-6">
                India&apos;s digital revolution is being driven by vernacular audiences. Viewers in Maharashtra and Hindi-speaking states are seeking entertainment that mirrors their language, cultural nuances, and everyday reality.
              </p>
              <p className="text-zinc-400 text-sm leading-relaxed mb-8">
                While traditional advertising is often tuned out, storytelling builds trust. When your brand is organically woven into our films, web series, and reels, audiences perceive the partnership as authentic, creating higher recall, cultural resonance, and brand affinity.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-[#c9a84c]/10 border border-[#c9a84c]/30 flex items-center justify-center text-[#c9a84c] text-sm font-bold flex-shrink-0">
                    ✓
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-sm">Deep Cultural Trust</h3>
                    <p className="text-zinc-500 text-xs mt-1">Audiences form emotional bonds with regional content creators and recurring actors.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-[#c9a84c]/10 border border-[#c9a84c]/30 flex items-center justify-center text-[#c9a84c] text-sm font-bold flex-shrink-0">
                    ✓
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-sm">Multi-Generational Indian Households</h3>
                    <p className="text-zinc-500 text-xs mt-1">Our family dramas and engaging storylines are co-viewed across youth, parents, and decision-makers.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-[#c9a84c]/10 border border-[#c9a84c]/30 flex items-center justify-center text-[#c9a84c] text-sm font-bold flex-shrink-0">
                    ✓
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-sm">Active Tier 1, 2 &amp; Regional Purchasing Power</h3>
                    <p className="text-zinc-500 text-xs mt-1">Direct reach into Maharashtra&apos;s rapidly growing consumer markets including Mumbai, Pune, Nashik, and beyond.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#141414] border border-white/[0.08] rounded-3xl p-8 lg:p-10 relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#c9a84c]/5 rounded-full blur-2xl pointer-events-none" />
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#c9a84c]" />
                Audience Demographics &amp; Core Languages
              </h3>

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-2">
                    <span className="text-zinc-300">Marathi Language Content</span>
                    <span className="text-[#c9a84c]">Primary Focus</span>
                  </div>
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#c9a84c] to-[#e2c07a] rounded-full" style={{ width: '85%' }} />
                  </div>
                  <p className="text-[11px] text-zinc-500 mt-1.5">Deep penetration in urban &amp; semi-urban Maharashtra</p>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-2">
                    <span className="text-zinc-300">Hindi Language Content</span>
                    <span className="text-[#c9a84c]">Broad National Appeal</span>
                  </div>
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-zinc-400 to-white rounded-full" style={{ width: '65%' }} />
                  </div>
                  <p className="text-[11px] text-zinc-500 mt-1.5">High engagement across pan-India digital viewers</p>
                </div>

                <div className="pt-6 border-t border-white/[0.06]">
                  <h4 className="text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-3">Key Content Formats</h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-zinc-300">Original Web Series</span>
                    <span className="text-xs px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-zinc-300">Short Films</span>
                    <span className="text-xs px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-zinc-300">Vertical Shorts &amp; Reels</span>
                    <span className="text-xs px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-zinc-300">Music Videos</span>
                    <span className="text-xs px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-zinc-300">Branded Digital Sketches</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4–8. BRAND COLLABORATION OPPORTUNITIES ── */}
      <section id="opportunities" className="py-20 md:py-28 bg-[#111111] relative">
        <div className="section-divider-gold absolute top-0 inset-x-0" />
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-label text-[#c9a84c] mb-3">Collaboration Formats</p>
            <h2 className="text-cinematic text-white text-fluid-xl mb-4">
              How Brands Collaborate With JR Films
            </h2>
            <p className="text-zinc-400 text-sm md:text-base max-w-2xl mx-auto">
              From social media integrations to full custom-produced series, we offer versatile commercial solutions tailored to your marketing objectives.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Format 1: Social Media Promotions */}
            <div className="bg-[#161616] border border-white/[0.08] rounded-2xl p-7 hover:border-[#c9a84c]/30 hover:bg-[#1a1a1a] transition-all">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500/20 to-purple-500/20 border border-pink-500/30 flex items-center justify-center text-pink-400 mb-5">
                📱
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Social Media Promotions</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                Targeted Instagram and Facebook promotions leveraging our combined 600K+ followers. Includes dedicated promotional reels, creative video hooks, carousel posts, and interactive story campaigns.
              </p>
              <ul className="text-xs text-zinc-500 space-y-1.5">
                <li>• Co-authored Instagram Reels</li>
                <li>• Facebook video campaigns</li>
                <li>• Creator endorsement &amp; shoutouts</li>
              </ul>
            </div>

            {/* Format 2: YouTube Integrations & Shorts */}
            <div className="bg-[#161616] border border-white/[0.08] rounded-2xl p-7 hover:border-[#c9a84c]/30 hover:bg-[#1a1a1a] transition-all">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400 mb-5">
                ▶️
              </div>
              <h3 className="text-lg font-bold text-white mb-2">YouTube Integrations &amp; Shorts</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                Sponsored mid-roll segments, branded intros, and dedicated YouTube Shorts placed within trending JR Films releases to tap into 100K+ loyal subscribers.
              </p>
              <ul className="text-xs text-zinc-500 space-y-1.5">
                <li>• Dedicated 60-90s mid-roll brand segments</li>
                <li>• Branded YouTube Shorts &amp; Community posts</li>
                <li>• Video description links &amp; pinned comments</li>
              </ul>
            </div>

            {/* Format 3: Sponsored Entertainment */}
            <div className="bg-[#161616] border border-white/[0.08] rounded-2xl p-7 hover:border-[#c9a84c]/30 hover:bg-[#1a1a1a] transition-all">
              <div className="w-10 h-10 rounded-xl bg-[#c9a84c]/10 border border-[#c9a84c]/30 flex items-center justify-center text-[#c9a84c] mb-5">
                🎬
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Sponsored Entertainment</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                Full episodes or mini-series conceptually developed around your brand&apos;s ethos, positioning your product at the emotional peak of the storyline.
              </p>
              <ul className="text-xs text-zinc-500 space-y-1.5">
                <li>• Custom episodic web series</li>
                <li>• Branded short films with character integration</li>
                <li>• "Presented By" headline sponsorships</li>
              </ul>
            </div>

            {/* Format 4: Product Placement */}
            <div className="bg-[#161616] border border-white/[0.08] rounded-2xl p-7 hover:border-[#c9a84c]/30 hover:bg-[#1a1a1a] transition-all">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 mb-5">
                📦
              </div>
              <h3 className="text-lg font-bold text-white mb-2">In-Content Product Placement</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                Organic product usage by lead characters in films and web series. Seamlessly integrated into daily scenes so it feels natural to viewers.
              </p>
              <ul className="text-xs text-zinc-500 space-y-1.5">
                <li>• Active in-scene product usage &amp; handling</li>
                <li>• Passive visual placement in key environments</li>
                <li>• Verbal mention integrated into dialogues</li>
              </ul>
            </div>

            {/* Format 5: Regional Brand Campaigns */}
            <div className="bg-[#161616] border border-white/[0.08] rounded-2xl p-7 hover:border-[#c9a84c]/30 hover:bg-[#1a1a1a] transition-all">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-5">
                🚩
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Regional Brand Campaigns</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                Tailored Marathi and Hindi campaigns designed specifically for regional festivals, regional product rollouts, and Maharashtra-focused distribution.
              </p>
              <ul className="text-xs text-zinc-500 space-y-1.5">
                <li>• Festival campaigns (Ganesh Utsav, Diwali, Gudi Padwa)</li>
                <li>• Culturally authentic colloquial copywriting</li>
                <li>• Regional influencer amplification</li>
              </ul>
            </div>

            {/* Format 6: Brand Video Production */}
            <div className="bg-[#161616] border border-white/[0.08] rounded-2xl p-7 hover:border-[#c9a84c]/30 hover:bg-[#1a1a1a] transition-all">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-5">
                🎥
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Brand Video Production</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                High-end commercial films and corporate videos created for your company&apos;s own digital channels, website, paid ads, or television broadcasting.
              </p>
              <ul className="text-xs text-zinc-500 space-y-1.5">
                <li>• TV commercials (TVC) &amp; Digital ads (DVC)</li>
                <li>• Corporate profile films &amp; founder journeys</li>
                <li>• Product launch &amp; demo video assets</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── 9. AUTHENTIC PRODUCTION SHOWCASE ── */}
      <section className="py-20 md:py-28 bg-[#0d0d0d] relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-label text-[#c9a84c] mb-3">Production Capabilities</p>
            <h2 className="text-cinematic text-white text-fluid-xl mb-4">
              Proven Storytelling Execution
            </h2>
            <p className="text-zinc-400 text-sm md:text-base max-w-2xl mx-auto">
              Our productions demonstrate the breadth of our creative direction, cinematography, casting, and audience resonance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-[#141414] border border-white/[0.08] rounded-2xl p-6">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#c9a84c] bg-[#c9a84c]/10 px-3 py-1 rounded-full mb-4 inline-block">
                Drama &amp; Family Series
              </span>
              <h3 className="text-lg font-bold text-white mb-2">Original Drama Productions</h3>
              <p className="text-zinc-400 text-xs leading-relaxed mb-4">
                Deep emotional family storytelling like <em>Patharakha</em> that engages regional audiences across multiple episodes, proving long-term viewer loyalty.
              </p>
              <Link href="/series" className="text-xs text-[#c9a84c] hover:underline inline-flex items-center gap-1 font-medium">
                View Series Portfolio →
              </Link>
            </div>

            <div className="bg-[#141414] border border-white/[0.08] rounded-2xl p-6">
              <span className="text-[11px] font-bold uppercase tracking-wider text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full mb-4 inline-block">
                Genre &amp; Horror Entertainment
              </span>
              <h3 className="text-lg font-bold text-white mb-2">High-Engagement Genre Films</h3>
              <p className="text-zinc-400 text-xs leading-relaxed mb-4">
                Productions like <em>School Ghost</em> that capture immense youth curiosity and social media buzz with high-contrast suspense cinematography.
              </p>
              <Link href="/films" className="text-xs text-purple-400 hover:underline inline-flex items-center gap-1 font-medium">
                View Film Portfolio →
              </Link>
            </div>

            <div className="bg-[#141414] border border-white/[0.08] rounded-2xl p-6">
              <span className="text-[11px] font-bold uppercase tracking-wider text-pink-400 bg-pink-500/10 px-3 py-1 rounded-full mb-4 inline-block">
                Music &amp; Lifestyle
              </span>
              <h3 className="text-lg font-bold text-white mb-2">Music Videos &amp; Commercials</h3>
              <p className="text-zinc-400 text-xs leading-relaxed mb-4">
                Vibrant audio-visual productions, choreography, and stylish art direction designed for replay value and social platform virality.
              </p>
              <Link href="/music" className="text-xs text-pink-400 hover:underline inline-flex items-center gap-1 font-medium">
                View Music Portfolio →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 10. DEDICATED BRAND ENQUIRY FORM ── */}
      <section id="enquiry" className="py-20 md:py-32 bg-[#111111] relative">
        <div className="section-divider-gold absolute top-0 inset-x-0" />
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <div className="text-center mb-12">
            <p className="text-label text-[#c9a84c] mb-3">Partner With Us</p>
            <h2 className="text-cinematic text-white text-fluid-xl mb-4">
              Start Your Brand Collaboration
            </h2>
            <p className="text-zinc-400 text-sm md:text-base max-w-xl mx-auto">
              Tell us about your brand, campaign goals, and timeline. Our commercial desk will review your submission and connect with you directly.
            </p>
          </div>

          <BrandEnquiryForm />
        </div>
      </section>

      {/* ── 11. CONTACT & PARTNERSHIP DETAILS ── */}
      <section className="py-16 md:py-20 bg-[#0d0d0d] border-t border-white/[0.06]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-[#141414] border border-[#c9a84c]/20 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <p className="text-label text-[#c9a84c] mb-2">Direct Partnerships Desk</p>
              <h3 className="text-2xl font-bold text-white mb-2">Need a Custom Brand Pitch or Deck?</h3>
              <p className="text-zinc-400 text-sm max-w-lg leading-relaxed">
                We work directly with brand managers, media planners, and creative agencies to craft custom campaign concepts and media plans.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
              <a
                href="mailto:jrftunetalkies@gmail.com?subject=Brand%20Partnership%20Enquiry%20-%20JR%20Films%20India"
                className="btn-gold px-6 py-3.5 rounded-xl text-sm font-bold shadow-lg shadow-yellow-900/20 text-center"
              >
                jrftunetalkies@gmail.com
              </a>
              <Link
                href="/contact"
                className="btn-outline-gold px-6 py-3.5 rounded-xl text-sm font-semibold text-center"
              >
                All Contact Options
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
