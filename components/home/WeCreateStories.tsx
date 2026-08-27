'use client'
/**
 * WeCreateStories — large typography section.
 * "WE CREATE STORIES." then each medium type word staggered in on scroll.
 * Words: FILM · BRAND · DIGITAL · SOCIAL · MUSIC
 */
import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'

const WORDS = ['FILM', 'BRAND', 'DIGITAL', 'SOCIAL', 'MUSIC']

export default function WeCreateStories() {
  const sectionRef  = useRef<HTMLElement>(null)
  const headlineRef = useRef<HTMLDivElement>(null)
  const wordsRef    = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section  = sectionRef.current
    const headline = headlineRef.current
    const wordsEl  = wordsRef.current
    if (!section || !headline || !wordsEl) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      gsap.set([headline, wordsEl.children], { opacity: 1, y: 0 })
      return
    }

    gsap.set(headline, { opacity: 0, y: 60 })
    gsap.set(Array.from(wordsEl.children), { opacity: 0, y: 40 })

    // Headline reveal
    ScrollTrigger.create({
      trigger: section,
      start: 'top 80%',
      onEnter: () => {
        gsap.to(headline, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out' })
        gsap.to(Array.from(wordsEl.children), {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.1,
          delay: 0.45,
        })
      },
    })

    return () => ScrollTrigger.getAll().forEach(st => st.trigger === section && st.kill())
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#060510] py-28 md:py-40 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      {/* Subtle grain texture via CSS gradient */}
      <div className="absolute inset-0 opacity-[0.03] bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(255,255,255,0.8)_2px,rgba(255,255,255,0.8)_3px)] pointer-events-none" />

      {/* Vertical rule */}
      <div className="absolute left-12 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-purple-500/20 to-transparent hidden md:block" />

      <div className="max-w-6xl mx-auto">

        {/* Section label */}
        <p className="text-label text-purple-400 mb-10 md:mb-14">
          What We Do
        </p>

        {/* Main headline */}
        <div ref={headlineRef}>
          <h2 className="text-cinematic text-white text-fluid-2xl mb-12 md:mb-16 leading-[0.9]">
            We Create<br />
            <span className="text-gradient-purple">Stories.</span>
          </h2>
        </div>

        {/* Animated word list */}
        <div ref={wordsRef} className="flex flex-wrap gap-4 md:gap-6 items-center">
          {WORDS.map((word, i) => (
            <span key={word} className="flex items-center gap-4 md:gap-6">
              <span className="text-white text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight hover:text-gradient-purple transition-all duration-300 cursor-default">
                {word}
              </span>
              {i < WORDS.length - 1 && (
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500/50 flex-shrink-0 hidden sm:block" />
              )}
            </span>
          ))}
        </div>

        {/* Supporting text */}
        <p className="text-gray-500 text-sm md:text-base mt-10 md:mt-14 max-w-xl leading-relaxed">
          From concept to final delivery — we handle every stage of production
          for brands, businesses and creators who want content that works.
        </p>
      </div>
    </section>
  )
}
