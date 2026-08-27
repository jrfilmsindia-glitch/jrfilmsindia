'use client'
/**
 * useReveal — Intersection Observer scroll reveal hook.
 * Adds the class 'revealed' to the ref'd element when it enters the viewport.
 * Works with .reveal-up, .reveal-fade CSS utilities in globals.css.
 *
 * Resilient to:
 * - Hidden/background tabs (adds visibilitychange listener)
 * - Slow JS / animation failures (500ms timeout fallback)
 * - prefers-reduced-motion (instant reveal, no animation)
 */
import { useEffect, useRef } from 'react'

interface RevealOptions {
  threshold?: number
  rootMargin?: string
  once?: boolean
}

function reveal(el: HTMLElement) {
  el.classList.add('revealed')
}

function isInViewport(el: HTMLElement): boolean {
  const rect = el.getBoundingClientRect()
  return rect.top < window.innerHeight + 100 && rect.bottom > -100
}

export function useReveal<T extends HTMLElement>(options?: RevealOptions) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Already revealed? Nothing to do.
    if (el.classList.contains('revealed')) return

    // Respect prefers-reduced-motion: instantly show
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      reveal(el)
      return
    }

    // Absolute fallback: reveal after 500ms regardless of IO/visibility state
    const fallbackTimer = setTimeout(() => reveal(el), 500)

    // If page is hidden, wait for it to become visible, then check viewport
    const onVisible = () => {
      if (document.visibilityState === 'visible') {
        if (isInViewport(el)) reveal(el)
      }
    }
    document.addEventListener('visibilitychange', onVisible)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target as HTMLElement)
            clearTimeout(fallbackTimer)
            if (options?.once !== false) observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: options?.threshold ?? 0.1,
        rootMargin: options?.rootMargin ?? '0px 0px -48px 0px',
      }
    )

    observer.observe(el)

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisible)
      clearTimeout(fallbackTimer)
    }
  }, [options?.threshold, options?.rootMargin, options?.once])

  return ref
}

/**
 * useRevealChildren — reveals each direct child with a stagger delay.
 * Adds 'revealed' class to the container; CSS handles child transitions.
 */
export function useRevealChildren<T extends HTMLElement>(options?: RevealOptions) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (el.classList.contains('revealed')) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      reveal(el)
      return
    }

    const fallbackTimer = setTimeout(() => reveal(el), 500)

    const onVisible = () => {
      if (document.visibilityState === 'visible') {
        if (isInViewport(el)) reveal(el)
      }
    }
    document.addEventListener('visibilitychange', onVisible)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target as HTMLElement)
            clearTimeout(fallbackTimer)
            if (options?.once !== false) observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: options?.threshold ?? 0.05,
        rootMargin: options?.rootMargin ?? '0px 0px -32px 0px',
      }
    )

    observer.observe(el)

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisible)
      clearTimeout(fallbackTimer)
    }
  }, [options?.threshold, options?.rootMargin, options?.once])

  return ref
}
