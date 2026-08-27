import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ServicesClient from './ServicesClient'
import { createClient } from '@supabase/supabase-js'

export const revalidate = 3600

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL as string,
  process.env.SUPABASE_SECRET_KEY as string
)

const DEFAULT_SERVICES = [
  { name: 'Film Production',        description: 'Concept to screen — narrative films, brand films, documentary and commercial production. We manage every step so your story lands the way you imagined.' },
  { name: 'Brand Films',            description: 'Cinematic stories built around your brand. Films that carry emotion, communicate values and make your brand memorable.' },
  { name: 'Corporate Videos',       description: 'Professional video for pitches, annual events, employee comms and external communication. Polished, on-brand, delivered on time.' },
  { name: 'Social Media Content',   description: 'Platform-native content engineered for Instagram, YouTube, Facebook and beyond. We understand what works on each platform.' },
  { name: 'Reels & Short-Form',     description: 'Vertical-first, attention-grabbing content for Instagram Reels and YouTube Shorts. Quick stories that stop the scroll.' },
  { name: 'Music Videos',           description: 'Cinematic visuals that bring your music to life — from concept to colour grade. We work with artists of all scales.' },
  { name: 'Product Videos',         description: 'Showcase your product at its absolute best. Hero shots, feature demonstrations, launch videos and e-commerce content.' },
  { name: 'YouTube Content',        description: 'Long-form video strategy and production for growing channels. From script to thumbnails — we help you build an audience.' },
  { name: 'Cinematography',         description: 'Expert camera work — lighting design, framing and movement that gives your project a distinctive visual identity.' },
  { name: 'Direction',              description: 'Creative vision from script to final cut. We work with talent, manage sets and make sure every scene serves the story.' },
  { name: 'Editing & Post',         description: 'Colour grading, sound design, motion graphics and finishing. We take raw footage and deliver a polished final product.' },
  { name: 'End-to-End Production',  description: 'One team. Every stage. From the first brief to the final file — no handoffs, no gaps in communication, no compromise.' },
]

const PROCESS = [
  { num: '01', title: 'Brief',           desc: 'We listen to your vision, goals and requirements. Every project starts with understanding what you actually need.' },
  { num: '02', title: 'Pre-Production',  desc: 'Concept, script, storyboard, casting, location scouting and scheduling. We plan thoroughly so the shoot runs smoothly.' },
  { num: '03', title: 'Production',      desc: 'Professional crew, proper equipment, managed shoots. We capture everything needed and more.' },
  { num: '04', title: 'Post-Production', desc: 'Editing, colour grading, sound design and revisions. We deliver a polished final product on time.' },
]

export default async function ServicesPage() {
  const { data: dbServices } = await supabase
    .from('services')
    .select('*')
    .eq('active', true)
    .order('display_order')

  const services = dbServices?.length ? dbServices : DEFAULT_SERVICES

  return (
    <main className="min-h-screen bg-[#080610] text-white">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative pt-32 md:pt-44 pb-20 md:pb-28 px-6 md:px-12 lg:px-20 overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(124,58,237,0.2),transparent)] pointer-events-none" />

        <div className="max-w-6xl mx-auto">
          <p className="text-label text-purple-400 mb-6">What We Do</p>
          <h1 className="text-cinematic text-white text-fluid-2xl mb-8 leading-[0.92]">
            Production<br />
            <span className="text-gradient-purple">Services.</span>
          </h1>
          <p className="text-gray-400 text-base md:text-lg max-w-xl leading-relaxed mb-10">
            From concept to final delivery — we handle every stage of production
            so you can focus on your business.
          </p>
          <Link
            href="/start-a-project"
            className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white font-bold px-7 py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-purple-900/40 text-sm"
          >
            Start a Project
            <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
              <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/>
            </svg>
          </Link>
        </div>
      </section>

      {/* ── SERVICE LIST (client — animated) ── */}
      <ServicesClient services={services} />

      {/* ── PROCESS ── */}
      <section className="py-24 md:py-36 px-6 md:px-12 lg:px-20 bg-[#060510]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-14 md:mb-20">
            <p className="text-label text-purple-400 mb-3">How We Work</p>
            <h2 className="text-cinematic text-white text-fluid-xl">
              Our Process
            </h2>
          </div>

          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-0">
            {PROCESS.map((step, i) => (
              <div key={step.num} className="relative md:pr-8">
                {/* Connector line — desktop */}
                {i < PROCESS.length - 1 && (
                  <div className="hidden md:block absolute top-4 left-[2.5rem] right-0 h-px bg-gradient-to-r from-purple-500/30 to-transparent" />
                )}
                {/* Connector line — mobile */}
                {i < PROCESS.length - 1 && (
                  <div className="md:hidden absolute left-4 top-10 bottom-0 w-px bg-gradient-to-b from-purple-500/30 to-transparent" />
                )}

                <div className="flex md:flex-col gap-5 md:gap-0 pb-10 md:pb-0">
                  {/* Number badge */}
                  <div className="flex-shrink-0 w-9 h-9 rounded-full bg-purple-900/40 border border-purple-500/30 flex items-center justify-center relative z-10">
                    <span className="text-purple-400 text-xs font-bold">{step.num}</span>
                  </div>

                  {/* Content */}
                  <div className="md:mt-7">
                    <h3 className="text-white font-bold text-base mb-2">{step.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative py-24 md:py-36 px-6 md:px-12 lg:px-20 text-center overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[600px] h-[300px] rounded-full bg-purple-600/8 blur-[100px]" />
        </div>
        <div className="max-w-2xl mx-auto relative z-10">
          <p className="text-label text-purple-400 mb-5">Ready to Start?</p>
          <h2 className="text-cinematic text-white text-fluid-xl mb-6">
            Let&apos;s Make<br />
            <span className="text-gradient-purple">Something.</span>
          </h2>
          <p className="text-gray-400 text-base mb-10 leading-relaxed">
            Tell us about your project and we'll get back to you
            with a plan and a quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/start-a-project"
              className="inline-flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-500 text-white font-bold px-8 py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-purple-900/40"
            >
              Start a Project
            </Link>
            <Link
              href="/our-work"
              className="inline-flex items-center justify-center gap-2 bg-white/8 hover:bg-white/12 text-white font-semibold px-8 py-3.5 rounded-xl transition-all duration-200 border border-white/10"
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
