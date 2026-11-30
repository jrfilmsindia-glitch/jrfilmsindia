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
    <main className="min-h-screen bg-[#0d0d0d] text-white">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-44 md:pb-28 px-6 text-center overflow-hidden bg-[#0d0d0d]">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] rounded-full bg-[#c9a84c]/5 blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto relative z-10">
          <p className="text-label text-[#c9a84c] mb-6 flex items-center justify-center gap-3">
            <span className="w-8 h-px bg-[#c9a84c]" />
            About JR Films India
            <span className="w-8 h-px bg-[#c9a84c]" />
          </p>
          <h1 className="text-cinematic text-white text-fluid-2xl mb-8 leading-[0.98]">
            Creative Storytelling.<br />
            <span className="text-gold-gradient">Production Excellence.</span>
          </h1>
          <p className="text-zinc-400 text-base md:text-xl max-w-2xl mx-auto leading-relaxed">
            A Mumbai-based film production house and digital media company bridging the gap between compelling storytelling, regional audience reach, and commercial brand growth.
          </p>
        </div>

        <div className="section-divider-gold absolute bottom-0 inset-x-0" />
      </section>

      {/* Who We Are */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <p className="text-label text-[#c9a84c] mb-4">Who We Are</p>
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">
          Crafting stories that move people and build lasting connections.
        </h2>
        <div className="space-y-6 text-zinc-300 text-base md:text-lg leading-relaxed">
          <p>
            JR Films India is a full-service film production house, digital media company, and brand collaboration partner. We undertake commercial film production, branded entertainment, web series, corporate videos, music videos, and digital video campaigns — managing every phase from creative ideation to delivery.
          </p>
          <p>
            With an established digital presence across YouTube (100K+ subscribers), Instagram (300K+ followers), and Facebook (300K+ followers), JR Films connects authentic Marathi and Hindi narratives with passionate, highly engaged audiences across India.
          </p>
          <p>
            Our original productions span poignant family dramas such as <span className="text-white font-semibold">Patharakha</span> and suspenseful genre series like <span className="text-white font-semibold">School Ghost</span>, alongside viral short-form content and high-energy music videos. We combine deep narrative instinct with professional production standards to create memorable screen experiences.
          </p>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-20 bg-[#111111] relative">
        <div className="section-divider-gold absolute top-0 inset-x-0" />
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-14">
            <p className="text-label text-[#c9a84c] mb-3">Core Pillars</p>
            <h2 className="text-cinematic text-white text-fluid-xl">How We Approach Every Project</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {VALUES.map(v => (
              <div key={v.title} className="bg-[#161616] border border-white/[0.08] rounded-2xl p-8 hover:border-[#c9a84c]/30 transition-all">
                <div className="w-8 h-px bg-[#c9a84c] mb-4" />
                <h3 className="text-white text-lg font-bold mb-3">{v.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="section-divider-gold absolute bottom-0 inset-x-0" />
      </section>

      {/* Quick Connect & CTAs */}
      <section className="py-20 px-6 max-w-4xl mx-auto text-center">
        <p className="text-label text-[#c9a84c] mb-4">Collaborate With Us</p>
        <h2 className="text-cinematic text-white text-3xl md:text-5xl mb-6">
          Ready to Work Together?
        </h2>
        <p className="text-zinc-400 text-base max-w-xl mx-auto mb-10 leading-relaxed">
          Whether you want to sponsor an upcoming series, commission a commercial, or partner on a digital campaign, our team is ready to collaborate.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/brand-collaborations"
            className="btn-gold px-8 py-4 rounded-xl font-bold text-sm shadow-xl shadow-yellow-900/20"
          >
            Partner With Us
          </Link>
          <Link
            href="/start-a-project"
            className="btn-outline-gold px-8 py-4 rounded-xl font-semibold text-sm"
          >
            Start a Production Project
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
