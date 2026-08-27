import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About – JR Films India | Film & Content Production House',
  description: 'JR Films India is a film and content production house creating films, branded content, corporate videos and digital stories for brands, businesses and creators.',
}

const VALUES = [
  { title: 'Authentic Storytelling', desc: 'Every project begins with a genuine story — real emotions, real people, real impact.' },
  { title: 'Creative Excellence', desc: 'We approach every production with the same care, regardless of scale or format.' },
  { title: 'End-to-End Service', desc: 'From concept to final delivery, we handle every stage of the production process.' },
  { title: 'Client Partnership', desc: 'We work closely with every client to ensure their vision is realised on screen.' },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#08060f] text-white">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-16 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(124,58,237,0.25),transparent)] pointer-events-none" />
        <p className="text-purple-400 text-xs font-bold tracking-[0.3em] uppercase mb-4">About Us</p>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 bg-gradient-to-br from-white via-white to-purple-300 bg-clip-text text-transparent">
          JR Films India
        </h1>
        <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          Film & Content Production House. We create visual stories for brands, businesses, creators and audiences.
        </p>
      </section>

      {/* Who We Are */}
      <section className="max-w-3xl mx-auto px-6 pb-16">
        <p className="text-purple-400 text-xs font-bold tracking-[0.25em] uppercase mb-4">Who We Are</p>
        <div className="space-y-5 text-gray-400 text-base leading-relaxed">
          <p>
            JR Films India is a film and content production house focused on creating engaging visual stories for brands, businesses, creators and audiences. We undertake film production, branded content, corporate videos, social media content, music videos and digital storytelling — handling every stage from concept to final delivery.
          </p>
          <p>
            What started as a passion project has grown into a creative production house producing original Marathi and Hindi content — short films, web series, vertical-format stories, songs and branded videos — all crafted with the same care, regardless of length or format.
          </p>
          <p>
            Our work spans emotional family dramas like <span className="text-white font-medium">Patharakha</span> and spine-chilling horror series like <span className="text-white font-medium">School Ghost</span>, alongside short-form content and brand films. We believe great stories don't require big budgets — just honesty, creative thinking and the right team.
          </p>
        </div>
      </section>

      {/* What We Do */}
      <section className="border-t border-white/5">
        <div className="max-w-5xl mx-auto px-6 py-16">
          <p className="text-purple-400 text-xs font-bold tracking-[0.25em] uppercase mb-4">What We Do</p>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-10">We handle your production from start to finish.</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {VALUES.map(v => (
              <div key={v.title} className="bg-white/[0.03] border border-white/8 rounded-2xl p-6">
                <h3 className="text-white font-bold mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Connect */}
      <section className="border-t border-white/5">
        <div className="max-w-3xl mx-auto px-6 py-16">
          <p className="text-purple-400 text-xs font-bold tracking-[0.25em] uppercase mb-4">Find Us</p>
          <h2 className="text-white text-xl font-bold mb-6">Connect with us</h2>
          <div className="flex flex-wrap gap-4 mb-10">
            <a href="https://www.youtube.com/@JR_Films2023" target="_blank" className="text-sm text-gray-400 hover:text-purple-400 transition flex items-center gap-2 bg-white/5 border border-white/8 px-4 py-2 rounded-lg">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-red-500"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              YouTube
            </a>
            <a href="https://www.instagram.com/jrfilms_india" target="_blank" className="text-sm text-gray-400 hover:text-purple-400 transition flex items-center gap-2 bg-white/5 border border-white/8 px-4 py-2 rounded-lg">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-pink-500"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              Instagram
            </a>
            <a href="https://www.facebook.com/share/1G6cE8i68Z/" target="_blank" className="text-sm text-gray-400 hover:text-purple-400 transition flex items-center gap-2 bg-white/5 border border-white/8 px-4 py-2 rounded-lg">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-blue-500"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              Facebook
            </a>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/start-a-project" className="bg-purple-600 hover:bg-purple-500 text-white font-bold px-7 py-3.5 rounded-xl transition text-sm shadow-lg shadow-purple-900/40 text-center">
              Start a Project
            </Link>
            <Link href="/our-work" className="bg-white/10 hover:bg-white/15 text-white font-semibold px-7 py-3.5 rounded-xl transition text-sm text-center">
              View Our Work
            </Link>
            <Link href="/team" className="bg-white/10 hover:bg-white/15 text-white font-semibold px-7 py-3.5 rounded-xl transition text-sm text-center">
              Meet the Team
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
