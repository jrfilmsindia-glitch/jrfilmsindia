import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Us | JR Films India',
  description: 'Get in touch with JR Films India for brand collaborations, film production, commercial videos, and creative partnerships.',
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#09090b] text-[#e4e4e7]">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 px-6 text-center overflow-hidden bg-[#09090b]">
        <div className="max-w-3xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c]" />
            <span className="text-[11px] tracking-[0.2em] uppercase font-semibold text-[#dfc17b]">
              Connect With JR Films India
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-tight leading-[1.15] mb-4">
            Let&apos;s Create Something<br />
            <span className="text-gold-gradient font-normal italic">That Matters.</span>
          </h1>

          <p className="text-zinc-400 text-xs md:text-sm max-w-xl mx-auto leading-relaxed">
            Reach out directly for brand partnerships, commercial film production, or media inquiries.
          </p>
        </div>

        <div className="section-divider-gold absolute bottom-0 inset-x-0" />
      </section>

      <section className="max-w-5xl mx-auto px-6 md:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Contact details */}
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
            <p className="text-label text-[#c9a84c] mb-1">Headquarters</p>
            <h2 className="text-white font-semibold text-xl mb-3">JR Films India</h2>
            <p className="text-zinc-400 text-xs leading-relaxed mb-6">
              Film Production House, Digital Media Company &amp; Brand Collaboration Partner. Operating across Maharashtra and pan-India.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#c9a84c] flex-shrink-0 text-xs">
                  ✉
                </div>
                <div>
                  <p className="text-[11px] text-zinc-500 uppercase tracking-wider font-semibold">Official Email</p>
                  <a href="mailto:jrftunetalkies@gmail.com" className="text-white hover:text-[#c9a84c] transition text-xs font-medium">
                    jrftunetalkies@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#c9a84c] flex-shrink-0 text-xs">
                  📍
                </div>
                <div>
                  <p className="text-[11px] text-zinc-500 uppercase tracking-wider font-semibold">Location</p>
                  <span className="text-white text-xs font-medium">Mumbai, Maharashtra, India</span>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="mt-8 pt-6 border-t border-white/[0.06]">
              <p className="text-zinc-500 text-[11px] uppercase font-bold tracking-widest mb-3">Official Channels</p>
              <div className="flex gap-2">
                <a
                  href="https://www.youtube.com/@JR_Films2023"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-zinc-400 hover:text-white hover:border-red-500 transition-colors"
                >
                  YouTube (100K+)
                </a>
                <a
                  href="https://www.instagram.com/jrfilms_india"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-zinc-400 hover:text-white hover:border-pink-500 transition-colors"
                >
                  Instagram (300K+)
                </a>
                <a
                  href="https://www.facebook.com/justrealfilms/followers/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-zinc-400 hover:text-white hover:border-blue-500 transition-colors"
                >
                  Facebook (183K)
                </a>
              </div>
            </div>
          </div>

          {/* Quick Action Cards */}
          <div className="flex flex-col gap-4">
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-[#c9a84c]/20 flex flex-col justify-between">
              <div>
                <p className="text-label text-[#c9a84c] mb-1">Advertisers &amp; Agencies</p>
                <h3 className="text-white font-semibold text-lg mb-2">Brand Collaborations</h3>
                <p className="text-zinc-400 text-xs leading-relaxed mb-4">
                  Explore sponsored entertainment, product placements, and digital promotional campaigns reaching 100K+ subscribers on YouTube and 483K+ combined followers across Instagram and Facebook.
                </p>
              </div>
              <Link
                href="/brand-collaborations#enquiry"
                className="btn-gold px-5 py-2.5 rounded-lg font-semibold text-xs text-center"
              >
                Go to Brand Collaboration Form →
              </Link>
            </div>

            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex flex-col justify-between">
              <div>
                <p className="text-label text-zinc-500 mb-1">Video Production</p>
                <h3 className="text-white font-semibold text-lg mb-2">Production Projects</h3>
                <p className="text-zinc-400 text-xs leading-relaxed mb-4">
                  Commission advertising commercials, corporate films, short films, music videos, or full web series productions.
                </p>
              </div>
              <Link
                href="/start-a-project"
                className="btn-outline-gold px-5 py-2.5 rounded-lg font-medium text-xs text-center"
              >
                Submit Production Brief →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
