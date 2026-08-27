'use client'
/**
 * WhatWeDo — editorial numbered service list.
 * Desktop: hover a service → description reveals inline.
 * Mobile: static list with description shown.
 * Respects prefers-reduced-motion.
 */
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { gsap, ScrollTrigger } from '@/lib/gsap'

const SERVICES = [
  { num: '01', title: 'Film Production',       desc: 'Concept to screen — narrative films, brand films, documentary.' },
  { num: '02', title: 'Brand Films',            desc: 'Cinematic stories that make your brand unforgettable.' },
  { num: '03', title: 'Corporate Content',      desc: 'Professional video for pitches, events and internal comms.' },
  { num: '04', title: 'Social Media Content',   desc: 'Platform-native content engineered for engagement.' },
  { num: '05', title: 'Reels & Short-Form',     desc: 'Vertical-first storytelling for Instagram and YouTube Shorts.' },
  { num: '06', title: 'Music Videos',           desc: 'Cinematic visuals that bring your music to life.' },
  { num: '07', title: 'Product Videos',         desc: 'Showcase your product at its absolute best.' },
  { num: '08', title: 'YouTube Content',        desc: 'Long-form video strategy and production for growing channels.' },
  { num: '09', title: 'Cinematography',         desc: 'Expert camera work — lighting, framing, movement.' },
  { num: '10', title: 'Direction',              desc: 'Creative vision from script to final cut.' },
  { num: '11', title: 'Editing & Post',         desc: 'Colour grading, sound design, VFX and finishing.' },
  { num: '12', title: 'End-to-End Production',  desc: 'One team. Every stage. Zero compromise.' },
]

export default function WhatWeDo() {
  const sectionRef  = useRef<HTMLElement>(null)
  const headerRef   = useRef<HTMLDivElement>(null)
  const listRef     = useRef<HTMLUListElement>(null)
  const [active, setActive] = useState<number | null>(null)

  useEffect(() => {
    const header = headerRef.current
    const list   = listRef.current
    if (!header || !list) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      gsap.set([header, ...Array.from(list.children)], { opacity: 1, y: 0 })
      return
    }

    gsap.set(header, { opacity: 0, y: 30 })
    gsap.set(Array.from(list.children), { opacity: 0, y: 20 })

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 80%',
      onEnter: () => {
        gsap.to(header, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
        gsap.to(Array.from(list.children), {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.04,
          delay: 0.2,
        })
      },
    })

    return () => ScrollTrigger.getAll().forEach(st => st.trigger === sectionRef.current && st.kill())
  }, [])

  return (
    <section
      ref={sectionRef}
      className="py-24 md:py-36 bg-[#0a0710] px-6 md:px-12 lg:px-20"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="mb-12 md:mb-16">
          <p className="text-label text-purple-400 mb-3">Services</p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="text-cinematic text-white text-fluid-xl">What We Do</h2>
            <Link
              href="/services"
              className="text-gray-500 hover:text-white text-sm font-semibold transition-colors flex items-center gap-1.5"
            >
              All services
              <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5">
                <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/>
              </svg>
            </Link>
          </div>
        </div>

        {/* Service list */}
        <ul ref={listRef} className="divide-y divide-white/[0.06]">
          {SERVICES.map((svc, i) => (
            <li
              key={svc.num}
              className="group relative"
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
            >
              <div className="flex items-baseline gap-4 md:gap-8 py-5 md:py-6 cursor-default">
                {/* Number */}
                <span className="text-gray-700 text-xs font-mono tracking-wider flex-shrink-0 w-6 group-hover:text-purple-500 transition-colors duration-200">
                  {svc.num}
                </span>

                {/* Service name */}
                <span className={`text-lg md:text-2xl lg:text-3xl font-bold tracking-tight transition-colors duration-200 ${
                  active === i ? 'text-white' : 'text-gray-300 group-hover:text-white'
                }`}>
                  {svc.title}
                </span>

                {/* Description — desktop: revealed on hover; mobile: always visible */}
                <span className={`
                  hidden md:block text-gray-500 text-sm leading-relaxed ml-auto max-w-xs text-right transition-all duration-300
                  ${active === i ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'}
                `}>
                  {svc.desc}
                </span>

                {/* Arrow */}
                <span className={`flex-shrink-0 text-purple-500 transition-all duration-200 ${
                  active === i ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'
                } hidden md:block`}>
                  <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
                    <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/>
                  </svg>
                </span>
              </div>

              {/* Mobile description */}
              <p className="md:hidden text-gray-500 text-sm pb-4 leading-relaxed pl-10">
                {svc.desc}
              </p>

              {/* Hover highlight line */}
              <div className={`absolute bottom-0 left-0 h-px bg-purple-500/40 transition-all duration-300 ${
                active === i ? 'w-full' : 'w-0'
              }`} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
