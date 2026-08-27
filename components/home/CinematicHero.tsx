'use client'
/**
 * CinematicHero — full-screen opening hero.
 * GSAP timeline: background scale → badge → headline → tagline → CTAs → scroll indicator.
 * Respects prefers-reduced-motion.
 */
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { gsap } from '@/lib/gsap'

interface HeroVideo {
  thumbnail_url: string
  title: string
  id: string
}

interface CinematicHeroProps {
  featured?: HeroVideo | null
}

export default function CinematicHero({ featured }: CinematicHeroProps) {
  const bgRef      = useRef<HTMLDivElement>(null)
  const badgeRef   = useRef<HTMLDivElement>(null)
  const line1Ref   = useRef<HTMLSpanElement>(null)
  const line2Ref   = useRef<HTMLSpanElement>(null)
  const taglineRef = useRef<HTMLParagraphElement>(null)
  const ctasRef    = useRef<HTMLDivElement>(null)
  const scrollRef  = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const els = [
      bgRef.current,
      badgeRef.current,
      line1Ref.current,
      line2Ref.current,
      taglineRef.current,
      ctasRef.current,
      scrollRef.current,
    ].filter(Boolean)

    if (prefersReduced) {
      gsap.set(els, { opacity: 1, y: 0, scale: 1 })
      return
    }

    // Set initial states
    gsap.set(bgRef.current,      { scale: 1.08 })
    gsap.set([badgeRef.current, line1Ref.current, line2Ref.current], { opacity: 0, y: 30 })
    gsap.set([taglineRef.current, ctasRef.current], { opacity: 0, y: 20 })
    gsap.set(scrollRef.current,  { opacity: 0 })

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

    tl.to(bgRef.current,      { scale: 1, duration: 2.2, ease: 'power2.out' }, 0)
      .to(badgeRef.current,   { opacity: 1, y: 0, duration: 0.7 }, 0.35)
      .to(line1Ref.current,   { opacity: 1, y: 0, duration: 0.9 }, 0.55)
      .to(line2Ref.current,   { opacity: 1, y: 0, duration: 0.9 }, 0.72)
      .to(taglineRef.current, { opacity: 1, y: 0, duration: 0.7 }, 0.9)
      .to(ctasRef.current,    { opacity: 1, y: 0, duration: 0.7 }, 1.05)
      .to(scrollRef.current,  { opacity: 1, duration: 0.5 }, 1.35)

    return () => { tl.kill() }
  }, [])

  return (
    <div className="relative min-h-screen flex items-end pb-20 md:pb-28 overflow-hidden">
      {/* Background image with scale ref */}
      <div ref={bgRef} className="absolute inset-0 will-change-transform">
        {featured?.thumbnail_url ? (
          <Image
            src={featured.thumbnail_url}
            alt="JR Films India"
            fill
            className="object-cover object-top md:object-center"
            priority
            sizes="100vw"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-purple-950 via-[#0a0710] to-black" />
        )}
      </div>

      {/* Cinematic overlays — bottom darkness is strongest */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#080610] via-[#080610]/65 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-br from-purple-950/40 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#080610]/75 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 px-6 md:px-12 lg:px-20 max-w-4xl w-full pb-2">

        {/* Badge */}
        <div ref={badgeRef} className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full px-4 py-1.5 mb-6 md:mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
          <span className="text-white/80 text-[11px] font-bold tracking-[0.18em] uppercase">
            Film &amp; Content Production House
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-cinematic text-white mb-5 md:mb-6">
          <span ref={line1Ref} className="block text-5xl md:text-7xl lg:text-8xl">
            JR Films
          </span>
          <span
            ref={line2Ref}
            className="block text-5xl md:text-7xl lg:text-8xl text-gradient-purple"
          >
            India.
          </span>
        </h1>

        {/* Tagline */}
        <p ref={taglineRef} className="text-gray-300 text-base md:text-xl font-light mb-8 md:mb-10 max-w-xl leading-relaxed">
          We create films, branded content and digital stories<br className="hidden md:block" />
          that connect with audiences.
        </p>

        {/* CTAs */}
        <div ref={ctasRef} className="flex flex-wrap gap-3">
          <Link
            href="/our-work"
            className="inline-flex items-center gap-2 bg-white text-[#0a0710] font-bold px-6 md:px-8 py-3 md:py-3.5 rounded-xl transition-all duration-200 text-sm md:text-base hover:bg-gray-100 shadow-2xl"
          >
            View Our Work
            <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
              <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/>
            </svg>
          </Link>
          <Link
            href="/start-a-project"
            className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white font-bold px-6 md:px-8 py-3 md:py-3.5 rounded-xl transition-all duration-200 text-sm md:text-base shadow-xl shadow-purple-900/40"
          >
            Start a Project
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div ref={scrollRef} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="text-white/30 text-[10px] tracking-[0.25em] uppercase font-semibold">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent animate-pulse" />
      </div>
    </div>
  )
}
