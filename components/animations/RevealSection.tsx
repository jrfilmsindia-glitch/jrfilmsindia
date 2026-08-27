'use client'
/**
 * RevealSection — fades + slides a section into view on scroll.
 * Uses Intersection Observer + CSS. No GSAP ticker dependency.
 */
import { useReveal } from '@/hooks/useReveal'

interface RevealSectionProps {
  delay?: number
  className?: string
  children: React.ReactNode
}

export default function RevealSection({ delay = 0, className, children }: RevealSectionProps) {
  const ref = useReveal<HTMLDivElement>()

  return (
    <div
      ref={ref}
      className={`reveal-up ${className || ''}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  )
}
