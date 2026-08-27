'use client'
/**
 * ProductionTimeline — animated "From Concept to Screen" process.
 * The connecting line draws in via GSAP as the user scrolls.
 * Desktop: horizontal layout. Mobile: vertical.
 */
import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'

const STAGES = [
  { label: 'Concept',         icon: '💡', desc: 'Idea & brief' },
  { label: 'Script',          icon: '✍️', desc: 'Story & scripting' },
  { label: 'Pre-Production',  icon: '🎬', desc: 'Plan & prepare' },
  { label: 'Production',      icon: '🎥', desc: 'Shoot' },
  { label: 'Post-Production', icon: '🎞️', desc: 'Edit & grade' },
  { label: 'Delivery',        icon: '🚀', desc: 'Final output' },
]

export default function ProductionTimeline() {
  const sectionRef = useRef<HTMLElement>(null)
  const lineRef    = useRef<HTMLDivElement>(null)
  const stagesRef  = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const line    = lineRef.current
    const stages  = stagesRef.current
    if (!section || !line || !stages) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      gsap.set(line, { scaleX: 1, opacity: 1 })
      gsap.set(Array.from(stages.children), { opacity: 1, y: 0 })
      return
    }

    // Line draws from left to right (desktop) / top to bottom (vertical on mobile)
    gsap.set(line, { scaleX: 0, transformOrigin: 'left center', opacity: 1 })
    gsap.set(Array.from(stages.children), { opacity: 0, y: 16 })

    ScrollTrigger.create({
      trigger: section,
      start: 'top 75%',
      onEnter: () => {
        gsap.to(line, {
          scaleX: 1,
          duration: 1.6,
          ease: 'power2.inOut',
        })
        gsap.to(Array.from(stages.children), {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.12,
          delay: 0.2,
        })
      },
    })

    return () => ScrollTrigger.getAll().forEach(st => st.trigger === section && st.kill())
  }, [])

  return (
    <section
      ref={sectionRef}
      className="py-24 md:py-36 px-6 md:px-12 lg:px-20 bg-[#060510] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-14 md:mb-20">
          <p className="text-label text-purple-400 mb-3">Our Process</p>
          <h2 className="text-cinematic text-white text-fluid-xl">
            Concept<br className="hidden md:block" />
            <span className="text-gradient-purple"> to Screen.</span>
          </h2>
        </div>

        {/* Timeline — desktop horizontal */}
        <div className="hidden md:block relative">
          {/* Track */}
          <div className="absolute top-8 left-0 right-0 h-px bg-white/[0.07]" />
          {/* Animated fill line */}
          <div ref={lineRef} className="absolute top-8 left-0 right-0 h-px bg-gradient-to-r from-purple-500 to-pink-500" />

          {/* Stages */}
          <div ref={stagesRef} className="relative grid grid-cols-6 gap-4">
            {STAGES.map((stage, i) => (
              <div key={stage.label} className="flex flex-col items-center text-center">
                {/* Dot */}
                <div className="w-4 h-4 rounded-full bg-[#060510] border-2 border-purple-500 mb-5 relative z-10 flex-shrink-0" />
                {/* Content alternates above/below on large screens */}
                <div className="mt-0">
                  <div className="text-2xl mb-2">{stage.icon}</div>
                  <p className="text-white text-sm font-bold mb-1">{stage.label}</p>
                  <p className="text-gray-600 text-xs leading-relaxed">{stage.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile — vertical */}
        <div className="md:hidden relative pl-8">
          {/* Vertical line */}
          <div className="absolute left-3 top-2 bottom-2 w-px bg-white/10" />

          <div className="space-y-8">
            {STAGES.map((stage) => (
              <div key={stage.label} className="flex items-start gap-5 relative">
                {/* Dot */}
                <div className="absolute -left-5 top-1 w-3 h-3 rounded-full bg-purple-500 border-2 border-[#060510] z-10" />
                {/* Content */}
                <div>
                  <div className="text-xl mb-1">{stage.icon}</div>
                  <p className="text-white text-sm font-bold">{stage.label}</p>
                  <p className="text-gray-600 text-xs">{stage.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
