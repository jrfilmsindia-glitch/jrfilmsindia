'use client'
/**
 * HomepageCTA — the primary business conversion section.
 * "HAVE A STORY TO TELL?"
 * Full-width cinematic feel. Primary lead-gen endpoint.
 */
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { gsap, ScrollTrigger } from '@/lib/gsap'

export default function HomepageCTA() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const content = contentRef.current
    if (!section || !content) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) { gsap.set(content, { opacity: 1, y: 0 }); return }

    gsap.set(content, { opacity: 0, y: 40 })

    ScrollTrigger.create({
      trigger: section,
      start: 'top 75%',
      onEnter: () => gsap.to(content, { opacity: 1, y: 0, duration: 1.0, ease: 'power3.out' }),
    })

    return () => ScrollTrigger.getAll().forEach(st => st.trigger === section && st.kill())
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative py-32 md:py-44 px-6 md:px-12 lg:px-20 bg-[#080610] overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[800px] h-[400px] rounded-full bg-purple-600/10 blur-[120px]" />
      </div>
      {/* Top rule */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />

      <div ref={contentRef} className="max-w-4xl mx-auto text-center relative z-10">
        {/* Label */}
        <p className="text-label text-purple-400 mb-6">Let's Work Together</p>

        {/* Headline */}
        <h2 className="text-cinematic text-white mb-6 leading-[0.92]">
          <span className="block text-fluid-2xl">Have a Story</span>
          <span className="block text-fluid-2xl">to Tell?</span>
        </h2>

        <p className="text-gray-400 text-base md:text-lg mb-12 leading-relaxed max-w-xl mx-auto">
          Let&apos;s create something worth watching.
          Tell us about your project and we&apos;ll take it from there.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
          <Link
            href="/start-a-project"
            className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white font-bold px-8 md:px-10 py-4 rounded-xl transition-all duration-200 text-base md:text-lg shadow-2xl shadow-purple-900/40 group"
          >
            Start a Project
            <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200">
              <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/>
            </svg>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white text-base font-semibold transition-colors duration-200"
          >
            Or email us →
          </Link>
        </div>

        {/* Reassurance */}
        <p className="text-gray-600 text-xs mt-8 tracking-wide">
          Mumbai, India · jrftunetalkies@gmail.com
        </p>
      </div>
    </section>
  )
}
