import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { createClient } from '@supabase/supabase-js'

export const revalidate = 3600

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL as string,
  process.env.SUPABASE_SECRET_KEY as string
)

const DEFAULT_SERVICES = [
  { name: 'Film Production', description: 'End-to-end film production from concept to final delivery. We handle every step of the process.', icon: '🎬' },
  { name: 'Brand Films', description: 'Creative films designed to communicate your brand\'s story, values and identity to your audience.', icon: '🏷️' },
  { name: 'Corporate Videos', description: 'Professional videos for companies, organisations and internal or external communication needs.', icon: '🏢' },
  { name: 'Social Media Content', description: 'Engaging content designed for Instagram, YouTube, Facebook and other digital platforms.', icon: '📱' },
  { name: 'Reels & Short-Form', description: 'Short-form video production optimised for digital platforms and maximum audience engagement.', icon: '▶️' },
  { name: 'Music Videos', description: 'Creative and visually compelling production for artists and music projects of all genres.', icon: '🎵' },
  { name: 'Product Videos', description: 'Compelling visual content designed to showcase your products effectively and drive conversions.', icon: '📦' },
  { name: 'Direction', description: 'Creative direction and execution to bring your vision to life with precision and artistry.', icon: '🎭' },
  { name: 'Cinematography', description: 'Professional camera operation and visual storytelling that makes every frame count.', icon: '📷' },
  { name: 'Editing & Post Production', description: 'Editing, colour grading, sound design and finishing to deliver a polished final product.', icon: '✂️' },
]

const PROCESS = [
  { step: '01', title: 'Brief', desc: 'We listen to your vision, goals and requirements.' },
  { step: '02', title: 'Pre-Production', desc: 'Concept, script, storyboard, casting and planning.' },
  { step: '03', title: 'Production', desc: 'Professional shoot with our experienced crew.' },
  { step: '04', title: 'Post-Production', desc: 'Editing, colour, sound and final delivery.' },
]

export default async function ServicesPage() {
  const { data: dbServices } = await supabase
    .from('services')
    .select('*')
    .eq('active', true)
    .order('display_order')

  const services = dbServices?.length ? dbServices : DEFAULT_SERVICES

  return (
    <main className="min-h-screen bg-[#08060f] text-white">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-16 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(124,58,237,0.25),transparent)] pointer-events-none" />
        <p className="text-purple-400 text-xs font-bold tracking-[0.3em] uppercase mb-4">What We Do</p>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 bg-gradient-to-br from-white via-white to-purple-300 bg-clip-text text-transparent">
          Our Services
        </h1>
        <p className="text-gray-400 text-base md:text-lg max-w-xl mx-auto mb-8">
          From concept to final delivery — we handle every stage of production so you can focus on your business.
        </p>
        <Link
          href="/start-a-project"
          className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white font-bold px-7 py-3.5 rounded-xl transition-all shadow-lg shadow-purple-900/40 text-sm"
        >
          Start a Project
          <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
            <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/>
          </svg>
        </Link>
      </section>

      {/* Services grid */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s: any) => (
            <div
              key={s.name}
              className="group bg-white/[0.03] hover:bg-white/[0.06] border border-white/8 hover:border-purple-500/30 rounded-2xl p-6 transition-all duration-200"
            >
              <div className="text-3xl mb-4">{s.icon}</div>
              <h3 className="text-white font-bold text-base mb-2">{s.name}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Process */}
      <section className="border-t border-white/5">
        <div className="max-w-5xl mx-auto px-6 py-20">
          <div className="text-center mb-14">
            <p className="text-purple-400 text-xs font-bold tracking-[0.3em] uppercase mb-4">How We Work</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">From Concept to Delivery</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {PROCESS.map((p, i) => (
              <div key={p.step} className="relative">
                {i < PROCESS.length - 1 && (
                  <div className="hidden md:block absolute top-6 left-full w-full h-px bg-gradient-to-r from-purple-500/40 to-transparent -translate-x-4 z-0" />
                )}
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-full bg-purple-900/50 border border-purple-500/30 flex items-center justify-center mb-4">
                    <span className="text-purple-400 text-sm font-bold">{p.step}</span>
                  </div>
                  <h3 className="text-white font-bold text-base mb-2">{p.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/5 px-6 py-20 text-center">
        <div className="max-w-lg mx-auto">
          <h2 className="text-3xl font-extrabold text-white mb-4">Have a project in mind?</h2>
          <p className="text-gray-400 text-base mb-8">Tell us about your project and we'll help you bring it to life.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/start-a-project" className="bg-purple-600 hover:bg-purple-500 text-white font-bold px-8 py-3.5 rounded-xl transition text-sm shadow-lg shadow-purple-900/40">
              Start a Project
            </Link>
            <Link href="/our-work" className="bg-white/10 hover:bg-white/15 text-white font-semibold px-8 py-3.5 rounded-xl transition text-sm">
              View Our Work
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
