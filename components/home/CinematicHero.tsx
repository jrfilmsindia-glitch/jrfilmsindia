'use client'
/**
 * CinematicHero — full-screen opening hero.
 * Animation: pure CSS @keyframes (no GSAP, no ticker dependency).
 * Background scale + text staggered reveal.
 *
 * Resilience:
 * - Starts with CSS animation (fast path — runs immediately in foreground tabs)
 * - useEffect adds 'hero-animate' class so animations start when tab is active
 * - visibilitychange listener: if page starts hidden, fires animations when tab focused
 * - 2s fallback: forcibly shows all hero elements (opacity: 1) if nothing else worked
 */
import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useRef } from 'react'

interface HeroVideo {
  thumbnail_url: string
  title: string
  id: string
}

interface CinematicHeroProps {
  featured?: HeroVideo | null
}

export default function CinematicHero({ featured }: CinematicHeroProps) {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return

    // Respect reduced motion — immediately show everything
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      hero.classList.add('hero-animate')
      // Force all animated children visible
      hero.querySelectorAll<HTMLElement>('[class*="-anim"]').forEach(el => {
        el.style.opacity = '1'
        el.style.transform = 'none'
        el.style.animation = 'none'
      })
      return
    }

    const startAnimations = () => {
      hero.classList.add('hero-animate')
    }

    // If visible, start immediately (one rAF to ensure styles are resolved)
    if (document.visibilityState === 'visible') {
      requestAnimationFrame(startAnimations)
    } else {
      // Tab is hidden — wait for it to become visible
      const onVisible = () => {
        if (document.visibilityState === 'visible') {
          startAnimations()
          document.removeEventListener('visibilitychange', onVisible)
        }
      }
      document.addEventListener('visibilitychange', onVisible)
    }

    // Absolute fallback: force hero content visible after 2s regardless
    const fallback = setTimeout(() => {
      if (!hero) return
      hero.querySelectorAll<HTMLElement>('[class*="-anim"]').forEach(el => {
        el.style.opacity = '1'
        el.style.transform = 'none'
      })
    }, 2000)

    return () => clearTimeout(fallback)
  }, [])

  return (
    <div ref={heroRef} className="relative min-h-screen flex items-end pb-20 md:pb-28 overflow-hidden">
      {/* Background image — CSS scale animation */}
      <div className="absolute inset-0 hero-bg-anim">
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

      {/* Cinematic overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#080610] via-[#080610]/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-br from-purple-950/40 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#080610]/80 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 px-6 md:px-12 lg:px-20 max-w-4xl w-full pb-2">

        {/* Badge */}
        <div className="hero-badge-anim inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full px-4 py-1.5 mb-6 md:mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
          <span className="text-white/80 text-[11px] font-bold tracking-[0.18em] uppercase">
            Film &amp; Content Production House
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-cinematic text-white mb-5 md:mb-6">
          <span className="hero-line1-anim block text-5xl md:text-7xl lg:text-8xl">
            JR Films
          </span>
          <span className="hero-line2-anim block text-5xl md:text-7xl lg:text-8xl text-gradient-purple">
            India.
          </span>
        </h1>

        {/* Tagline */}
        <p className="hero-tagline-anim text-gray-300 text-base md:text-xl font-light mb-8 md:mb-10 max-w-xl leading-relaxed">
          We create films, branded content and digital stories<br className="hidden md:block" />
          that connect with audiences.
        </p>

        {/* CTAs */}
        <div className="hero-ctas-anim flex flex-wrap gap-3">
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
      <div className="hero-scroll-anim absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <span className="text-white/30 text-[10px] tracking-[0.25em] uppercase font-semibold">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent animate-pulse" />
      </div>
    </div>
  )
}
