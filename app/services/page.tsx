import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ServicesClient from './ServicesClient'
import { createClient } from '@supabase/supabase-js'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Production Services | JR Films India',
  description: 'From concept to screen — advertising films, commercial production, corporate videos, web series, short films, music videos, and digital video production.',
  openGraph: {
    title: 'Production Services | JR Films India',
    description: 'Professional video & film production capabilities. Advertising, corporate videos, music videos, short films and series across India.',
  },
}

export const revalidate = 3600

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL as string,
  process.env.SUPABASE_SECRET_KEY as string
)

const DEFAULT_SERVICES = [
  { name: 'Film Production',        description: 'Concept to screen — narrative films, brand films, documentary and commercial production. We manage every step so your story lands with impact.' },
  { name: 'Brand Films & Commercials', description: 'Cinematic commercials designed to communicate brand identity, create emotional hooks, and drive consumer recall.' },
  { name: 'Corporate Videos',       description: 'Professional video for corporate showcases, founder profiles, internal summits, and external communications.' },
  { name: 'Social Media Video Production', description: 'Platform-native video engineered for Instagram, YouTube, and Facebook that captures audience attention.' },
  { name: 'Reels & Short-Form Content', description: 'Vertical-first, attention-grabbing content for Instagram Reels and YouTube Shorts designed to stop the scroll.' },
  { name: 'Music Videos',           description: 'Vibrant visuals and stylish art direction bringing music to life — from pre-production to color grading.' },
  { name: 'Product Videos & Promos', description: 'High-definition showcase of product aesthetics, key features, packaging, and real-world application.' },
  { name: 'Web Series Production',  description: 'Episodic storytelling with multi-character arcs, comprehensive pre-production, set design, and production management.' },
  { name: 'Cinematography & Camera', description: 'Expert camera craft — lighting design, framing, and visual style tailored to each narrative.' },
  { name: 'Direction & Screenplay', description: 'Creative direction, script development, and talent coaching from initial treatment to the final cut.' },
  { name: 'Editing & Post-Production', description: 'Color grading, sound design, visual finishing, and multi-platform aspect ratio mastering.' },
  { name: 'End-to-End Production',  description: 'A single, cohesive creative team managing everything from initial brief to deliverable files.' },
]

const PROCESS = [
  { num: '01', title: 'Creative Brief', desc: 'We dissect your core message, audience demographic, and aesthetic goals.' },
  { num: '02', title: 'Pre-Production', desc: 'Scriptwriting, storyboards, location scouting, casting, and shoot logistics.' },
  { num: '03', title: 'Production Shoot', desc: 'State-of-the-art camera packages, lighting rigs, audio capture, and seasoned crew.' },
  { num: '04', title: 'Post & Delivery', desc: 'Assembly cut, color grade, audio mix, subtitle authoring, and multi-format delivery.' },
]

export default async function ServicesPage() {
  const { data: dbServices } = await supabase
    .from('services')
    .select('*')
    .eq('active', true)
    .order('display_order')

  const services = dbServices?.length ? dbServices : DEFAULT_SERVICES

  return (
    <main className="min-h-screen bg-[#09090b] text-[#e4e4e7]">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 px-6 md:px-10 overflow-hidden bg-[#09090b]">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c]" />
            <span className="text-[11px] tracking-[0.2em] uppercase font-semibold text-[#dfc17b]">
              Full-Service Video Production
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-tight leading-[1.15] mb-4">
            From Concept<br />
            <span className="text-gold-gradient font-normal italic">to Screen.</span>
          </h1>

          <p className="text-zinc-300 text-xs md:text-sm max-w-xl mx-auto leading-relaxed mb-8">
            JR Films India delivers end-to-end film and video production services for brands, corporate clients, agencies, and creators across India.
          </p>

          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              href="/start-a-project"
              className="btn-gold px-6 py-2.5 rounded-lg text-xs md:text-sm font-semibold shadow-md"
            >
              Start a Production Project
            </Link>
            <Link
              href="/brand-collaborations"
              className="btn-outline-gold px-6 py-2.5 rounded-lg text-xs md:text-sm font-medium"
            >
              Explore Brand Collaborations
            </Link>
          </div>
        </div>

        <div className="section-divider-gold absolute bottom-0 inset-x-0" />
      </section>

      {/* ── SERVICE LIST (client — animated) ── */}
      <ServicesClient services={services} />

      {/* ── PROCESS ── */}
      <section className="py-16 md:py-20 px-6 md:px-10 bg-[#0e0e11] border-y border-white/[0.08]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <p className="text-label text-[#c9a84c] mb-1">Our Methodology</p>
            <h2 className="text-xl md:text-2xl font-semibold text-white tracking-tight">
              Production Process
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {PROCESS.map((step) => (
              <div key={step.num} className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                <div className="text-xs font-mono font-bold text-[#c9a84c] mb-2">{step.num}</div>
                <h3 className="text-sm font-semibold text-white mb-1.5">{step.title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 md:py-24 px-6 text-center bg-[#09090b]">
        <div className="max-w-xl mx-auto">
          <p className="text-label text-[#c9a84c] mb-2">Have a Brief?</p>
          <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-tight mb-3">
            Let&apos;s Create Your Next Film.
          </h2>
          <p className="text-zinc-400 text-xs md:text-sm mb-6 leading-relaxed">
            Tell us about your project requirements and we will review your objectives and provide a structured roadmap.
          </p>
          <div className="flex gap-3 justify-center">
            <Link
              href="/start-a-project"
              className="btn-gold px-6 py-2.5 rounded-lg text-xs md:text-sm font-semibold shadow-md"
            >
              Start a Project
            </Link>
            <Link
              href="/our-work"
              className="btn-outline-gold px-6 py-2.5 rounded-lg text-xs md:text-sm font-medium"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
