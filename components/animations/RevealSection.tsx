'use client'
/**
 * RevealSection — fades + slides a section into view on scroll.
 * Wraps children in a div. Respects prefers-reduced-motion.
 *
 * Props:
 *  - delay: seconds (default 0)
 *  - y: start Y offset px (default 32)
 *  - duration: animation duration seconds (default 0.8)
 *  - start: ScrollTrigger start position (default 'top 90%')
 *  - className: forwarded className
 *  - children
 */
import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'

interface RevealSectionProps {
  delay?: number
  y?: number
  duration?: number
  start?: string
  className?: string
  children: React.ReactNode
  once?: boolean
}

export default function RevealSection({
  delay = 0,
  y = 32,
  duration = 0.8,
  start = 'top 90%',
  className,
  children,
  once = true,
}: RevealSectionProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      gsap.set(el, { opacity: 1, y: 0 })
      return
    }

    gsap.set(el, { opacity: 0, y })

    const tween = gsap.to(el, {
      opacity: 1,
      y: 0,
      duration,
      ease: 'power3.out',
      delay,
      scrollTrigger: {
        trigger: el,
        start,
        toggleActions: once ? 'play none none none' : 'play reverse play reverse',
      },
    })

    return () => {
      tween.kill()
      ScrollTrigger.getAll().forEach(st => st.trigger === el && st.kill())
    }
  }, [delay, y, duration, start, once])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
