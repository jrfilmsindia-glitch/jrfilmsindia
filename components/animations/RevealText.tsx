'use client'
/**
 * RevealText — animates children text into view when scrolled to.
 * Uses GSAP ScrollTrigger. Respects prefers-reduced-motion.
 *
 * Props:
 *  - as: HTML tag to render ('h1' | 'h2' | 'h3' | 'p' | 'span')
 *  - delay: animation start delay in seconds (default 0)
 *  - stagger: stagger between lines in seconds (default 0.08)
 *  - y: starting vertical offset in px (default 40)
 *  - className: forwarded className
 *  - children
 *
 * For multi-line reveals, wrap each line in a <span> inside the element.
 * If children is a plain string, the entire element animates as one unit.
 */
import { useEffect, useRef, createElement } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'

type Tag = 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div'

interface RevealTextProps {
  as?: Tag
  delay?: number
  stagger?: number
  y?: number
  className?: string
  children: React.ReactNode
  /** Disable scroll trigger — animate in immediately (for hero elements) */
  immediate?: boolean
  /** Trigger start position for ScrollTrigger */
  start?: string
}

export default function RevealText({
  as = 'div',
  delay = 0,
  stagger = 0.08,
  y = 40,
  className,
  children,
  immediate = false,
  start = 'top 88%',
}: RevealTextProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Respect prefers-reduced-motion
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      // Just show everything immediately
      gsap.set(el, { opacity: 1, y: 0 })
      return
    }

    // Animate child spans if present, otherwise animate the element itself
    const targets = el.querySelectorAll('[data-reveal-line]')
    const animTargets = targets.length > 0 ? Array.from(targets) : [el]

    gsap.set(animTargets, { opacity: 0, y })

    const tween = gsap.to(animTargets, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      delay,
      stagger,
      ...(immediate
        ? {}
        : {
            scrollTrigger: {
              trigger: el,
              start,
              toggleActions: 'play none none none',
            },
          }),
    })

    return () => {
      tween.kill()
      if (!immediate) ScrollTrigger.getAll().forEach(st => st.trigger === el && st.kill())
    }
  }, [delay, stagger, y, immediate, start])

  return createElement(as, { ref, className }, children)
}
