'use client'
/**
 * useReveal — Intersection Observer scroll reveal hook.
 * Adds the class 'revealed' to the ref'd element when it enters the viewport.
 * Works with .reveal-up, .reveal-fade CSS utilities in globals.css.
 * No GSAP — uses native browser APIs only.
 */
import { useEffect, useRef } from 'react'

interface RevealOptions {
  threshold?: number
  rootMargin?: string
  once?: boolean
}

export function useReveal<T extends HTMLElement>(options?: RevealOptions) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Respect prefers-reduced-motion: instantly show
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('revealed')
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            if (options?.once !== false) {
              observer.unobserve(entry.target)
            }
          }
        })
      },
      {
        threshold: options?.threshold ?? 0.1,
        rootMargin: options?.rootMargin ?? '0px 0px -48px 0px',
      }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [options?.threshold, options?.rootMargin, options?.once])

  return ref
}

/**
 * useRevealChildren — reveals each direct child with a stagger delay.
 * Adds 'revealed' class to the container, CSS handles child transitions
 * using sibling selectors and transition-delay.
 */
export function useRevealChildren<T extends HTMLElement>(options?: RevealOptions) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('revealed')
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            if (options?.once !== false) {
              observer.unobserve(entry.target)
            }
          }
        })
      },
      {
        threshold: options?.threshold ?? 0.05,
        rootMargin: options?.rootMargin ?? '0px 0px -32px 0px',
      }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [options?.threshold, options?.rootMargin, options?.once])

  return ref
}
