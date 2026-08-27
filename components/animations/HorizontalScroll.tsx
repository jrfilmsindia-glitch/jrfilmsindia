'use client'
/**
 * HorizontalScroll — desktop-only horizontal scroll section driven by vertical scroll.
 * On mobile (< 1024px), renders children in a vertical flex column instead.
 *
 * Usage:
 *  <HorizontalScroll>
 *    <ProjectCard ... />
 *    <ProjectCard ... />
 *  </HorizontalScroll>
 *
 * How it works (desktop):
 * - The section takes full viewport height as the scroll "stage"
 * - ScrollTrigger pins the section and drives horizontal translateX
 * - Each child is expected to be 80vw wide with a small gap
 *
 * Props:
 *  - children: React nodes (the horizontal cards)
 *  - className: applied to the outer container
 *  - itemWidth: CSS width of each child item (default '80vw')
 *  - gap: gap between items in px (default 32)
 */
import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'

interface HorizontalScrollProps {
  children: React.ReactNode
  className?: string
  itemWidth?: string
  gap?: number
}

export default function HorizontalScroll({
  children,
  className = '',
  itemWidth = '75vw',
  gap = 32,
}: HorizontalScrollProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  useEffect(() => {
    if (!isDesktop) return
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    // Wait for layout
    const raf = requestAnimationFrame(() => {
      const trackWidth = track.scrollWidth
      const windowWidth = window.innerWidth
      const scrollDistance = trackWidth - windowWidth

      if (scrollDistance <= 0) return

      const st = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: () => `+=${scrollDistance}`,
        pin: true,
        scrub: 1.2,
        animation: gsap.to(track, {
          x: -scrollDistance,
          ease: 'none',
        }),
        invalidateOnRefresh: true,
      })

      return () => st.kill()
    })

    return () => {
      cancelAnimationFrame(raf)
      ScrollTrigger.getAll().forEach(st => st.trigger === section && st.kill())
    }
  }, [isDesktop])

  if (!isDesktop) {
    // Mobile: vertical stack
    return (
      <div className={`flex flex-col gap-8 ${className}`}>
        {children}
      </div>
    )
  }

  return (
    <section
      ref={sectionRef}
      className={`relative overflow-hidden ${className}`}
      style={{ height: '100vh' }}
    >
      <div
        ref={trackRef}
        className="flex items-center h-full will-change-transform"
        style={{ gap: `${gap}px`, paddingLeft: '5vw', paddingRight: '5vw' }}
      >
        {/* Wrap each child in a fixed-width container */}
        {Array.isArray(children)
          ? (children as React.ReactNode[]).map((child, i) => (
              <div key={i} className="flex-shrink-0 h-[75vh]" style={{ width: itemWidth }}>
                {child}
              </div>
            ))
          : (
            <div className="flex-shrink-0 h-[75vh]" style={{ width: itemWidth }}>
              {children}
            </div>
          )}
      </div>
    </section>
  )
}
