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
    <main className="min-h-screen bg-[#0d0d0d] text-white">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative pt-32 md:pt-44 pb-20 md:pb-28 px-6 md:px-12 lg:px-20 overflow-hidden bg-[#0d0d0d]">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] rounded-full bg-[#c9a84c]/5 blur-[120px] pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <p className="text-label text-[#c9a84c] mb-6">Production Capabilities</p>
          <h1 className="text-cinematic text-white text-fluid-2xl mb-8 leading-[0.95]">
            From Concept<br />
            <span className="text-gold-gradient">to Screen.</span>
          </h1>
          <p className="text-zinc-400 text-base md:text-lg max-w-2xl leading-relaxed mb-10">
            JR Films India delivers end-to-end film and video production services for brands, corporate clients, agencies, and creators across India.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/start-a-project"
              className="inline-flex items-center justify-center gap-2 btn-gold px-8 py-4 rounded-xl font-bold text-sm shadow-xl shadow-yellow-900/20"
            >
              Start a Production Project
              <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
                <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/>
              </svg>
            </Link>
            <Link
              href="/brand-collaborations"
              className="inline-flex items-center justify-center gap-2 btn-outline-gold px-8 py-4 rounded-xl font-semibold text-sm"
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
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-[#0d0d0d] relative">
        <div className="section-divider-gold absolute top-0 inset-x-0" />
        <div className="max-w-6xl mx-auto">
          <div className="mb-14 md:mb-20">
            <p className="text-label text-[#c9a84c] mb-3">Our Methodology</p>
            <h2 className="text-cinematic text-white text-fluid-xl">
              Production Process
            </h2>
          </div>

          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-0">
            {PROCESS.map((step, i) => (
              <div key={step.num} className="relative md:pr-8">
                {/* Connector line — desktop */}
                {i < PROCESS.length - 1 && (
                  <div className="hidden md:block absolute top-4 left-[2.5rem] right-0 h-px bg-gradient-to-r from-[#c9a84c]/40 to-transparent" />
                )}
                {/* Connector line — mobile */}
                {i < PROCESS.length - 1 && (
                  <div className="md:hidden absolute left-4 top-10 bottom-0 w-px bg-gradient-to-b from-[#c9a84c]/40 to-transparent" />
                )}

                <div className="flex md:flex-col gap-5 md:gap-0 pb-10 md:pb-0">
                  {/* Number badge */}
                  <div className="flex-shrink-0 w-9 h-9 rounded-full bg-[#c9a84c]/10 border border-[#c9a84c]/40 flex items-center justify-center relative z-10">
                    <span className="text-[#c9a84c] text-xs font-bold font-mono">{step.num}</span>
                  </div>

                  {/* Content */}
                  <div className="md:mt-7">
                    <h3 className="text-white font-bold text-base mb-2">{step.title}</h3>
                    <p className="text-zinc-400 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative py-24 md:py-32 px-6 md:px-12 lg:px-20 text-center overflow-hidden bg-[#111111]">
        <div className="section-divider-gold absolute top-0 inset-x-0" />
        <div className="max-w-2xl mx-auto relative z-10">
          <p className="text-label text-[#c9a84c] mb-5">Have a Vision?</p>
          <h2 className="text-cinematic text-white text-fluid-xl mb-6">
            Let&apos;s Create<br />
            <span className="text-gold-gradient">Your Next Film.</span>
          </h2>
          <p className="text-zinc-400 text-base mb-10 leading-relaxed">
            Tell us about your project requirements and we will review your objectives and provide a structured production roadmap.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/start-a-project"
              className="inline-flex items-center justify-center gap-2 btn-gold px-8 py-3.5 rounded-xl font-bold text-sm shadow-xl shadow-yellow-900/20"
            >
              Start a Project
            </Link>
            <Link
              href="/our-work"
              className="inline-flex items-center justify-center gap-2 btn-outline-gold px-8 py-3.5 rounded-xl font-semibold text-sm"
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
