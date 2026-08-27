'use client'
/**
 * RevealText — scroll-reveals a text element.
 * Uses Intersection Observer + CSS. No GSAP ticker dependency.
 */
import { createElement } from 'react'
import { useReveal } from '@/hooks/useReveal'

type Tag = 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div'

interface RevealTextProps {
  as?: Tag
  delay?: number
  className?: string
  children: React.ReactNode
}

export default function RevealText({ as = 'div', delay = 0, className, children }: RevealTextProps) {
  const ref = useReveal<HTMLElement>()
  return createElement(
    as,
    {
      ref,
      className: `reveal-up ${className || ''}`,
      style: delay ? { transitionDelay: `${delay}ms` } : undefined,
    },
    children
  )
}
