import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us | JR Films India — Film Production & Digital Media',
  description: 'JR Films India is a premier film production house and digital media company creating films, branded content, corporate videos and digital stories across India.',
  openGraph: {
    title: 'About Us | JR Films India',
    description: 'Stories that connect. Brands that grow. Discover JR Films India—film production, digital media distribution, and brand collaborations.',
  },
}

const VALUES = [
  {
    title: 'Authentic Storytelling',
    desc: 'Every production begins with a genuine narrative core — real human emotions, culturally grounded characters, and meaningful resonance.',
  },
  {
    title: 'Cinematic Craftsmanship',
    desc: 'We approach every project with uncompromising aesthetic care across lighting, framing, sound design, and color grading.',
  },
  {
    title: 'End-to-End Production',
    desc: 'From initial creative concept, scripting, and casting through to final post-production finishing and distribution.',
  },
  {
    title: 'Strategic Brand Partnership',
    desc: 'We integrate brand narratives seamlessly into digital storytelling, providing genuine audience reach without forced advertising.',
  },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#09090b] text-[#e4e4e7]">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 px-6 text-center overflow-hidden bg-[#09090b]">
        <div className="max-w-3xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c]" />
            <span className="text-[11px] tracking-[0.2em] uppercase font-semibold text-[#dfc17b]">
              About JR Films India
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-tight leading-[1.15] mb-4">
            Creative Storytelling.<br />
            <span className="text-gold-gradient font-normal italic">Production Excellence.</span>
          </h1>

          <p className="text-zinc-400 text-xs md:text-sm max-w-xl mx-auto leading-relaxed">
            A Mumbai-based film production house and digital media company bridging the gap between compelling storytelling, regional audience reach, and commercial brand growth.
          </p>
        </div>

        <div className="section-divider-gold absolute bottom-0 inset-x-0" />
      </section>

      {/* Who We Are */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <p className="text-label text-[#c9a84c] mb-2">Who We Are</p>
        <h2 className="text-xl md:text-2xl font-semibold text-white mb-6">
          Crafting stories that move people and build lasting connections.
        </h2>
        <div className="space-y-4 text-zinc-300 text-xs md:text-sm leading-relaxed">
          <p>
            JR Films India is a full-service film production house, digital media company, and brand collaboration partner. We undertake commercial film production, branded entertainment, web series, corporate videos, music videos, and digital video campaigns — managing every phase from creative ideation to delivery.
          </p>
          <p>
            With an established digital presence across YouTube (100K+ subscribers), Instagram (300K+ followers), and Facebook (300K+ followers), JR Films connects authentic Marathi and Hindi narratives with passionate, highly engaged audiences across India.
          </p>
          <p>
            Our original productions span poignant family dramas such as <span className="text-white font-medium">Patharakha</span> and suspenseful genre series like <span className="text-white font-medium">School Ghost</span>, alongside viral short-form content and high-energy music videos.
          </p>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-16 bg-[#0e0e11] border-y border-white/[0.08]">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="mb-10">
            <p className="text-label text-[#c9a84c] mb-1">Core Pillars</p>
            <h2 className="text-xl md:text-2xl font-semibold text-white">How We Approach Every Production</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {VALUES.map(v => (
              <div key={v.title} className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                <h3 className="text-sm font-semibold text-white mb-1.5">{v.title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Connect & CTAs */}
      <section className="py-16 px-6 max-w-xl mx-auto text-center">
        <p className="text-label text-[#c9a84c] mb-2">Collaborate</p>
        <h2 className="text-2xl md:text-3xl font-semibold text-white mb-3">
          Ready to Work Together?
        </h2>
        <p className="text-zinc-400 text-xs md:text-sm mb-6 leading-relaxed">
          Whether you want to sponsor an upcoming series, commission a commercial, or partner on a digital campaign, our team is ready to collaborate.
        </p>

        <div className="flex gap-3 justify-center">
          <Link
            href="/brand-collaborations"
            className="btn-gold px-6 py-2.5 rounded-lg text-xs md:text-sm font-semibold shadow-md"
          >
            Partner With Us
          </Link>
          <Link
            href="/start-a-project"
            className="btn-outline-gold px-6 py-2.5 rounded-lg text-xs md:text-sm font-medium"
          >
            Start a Project
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
