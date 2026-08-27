'use client'
/**
 * ImageMask — reveals an image using a clip-path wipe animation on scroll.
 * The image slides in from the specified direction.
 * Respects prefers-reduced-motion (falls back to opacity reveal).
 *
 * Props:
 *  - src, alt: image source and alt text
 *  - direction: wipe direction ('up' | 'left' | 'right' | 'down') default 'up'
 *  - delay: seconds (default 0)
 *  - duration: animation duration seconds (default 1.0)
 *  - start: ScrollTrigger start position
 *  - className: applied to the outer wrapper div
 *  - imgClassName: applied to the img element
 */
import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap, ScrollTrigger } from '@/lib/gsap'

type Direction = 'up' | 'down' | 'left' | 'right'

const CLIP_FROM: Record<Direction, string> = {
  up:    'inset(100% 0% 0% 0%)',
  down:  'inset(0% 0% 100% 0%)',
  left:  'inset(0% 100% 0% 0%)',
  right: 'inset(0% 0% 0% 100%)',
}
const CLIP_TO = 'inset(0% 0% 0% 0%)'

interface ImageMaskProps {
  src: string
  alt: string
  fill?: boolean
  width?: number
  height?: number
  direction?: Direction
  delay?: number
  duration?: number
  start?: string
  className?: string
  imgClassName?: string
  priority?: boolean
  sizes?: string
}

export default function ImageMask({
  src,
  alt,
  fill,
  width,
  height,
  direction = 'up',
  delay = 0,
  duration = 1.0,
  start = 'top 85%',
  className,
  imgClassName,
  priority,
  sizes,
}: ImageMaskProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = wrapperRef.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      gsap.set(el, { opacity: 1, clipPath: CLIP_TO })
      return
    }

    gsap.set(el, { clipPath: CLIP_FROM[direction], opacity: 1 })

    const tween = gsap.to(el, {
      clipPath: CLIP_TO,
      duration,
      ease: 'power3.inOut',
      delay,
      scrollTrigger: {
        trigger: el,
        start,
        toggleActions: 'play none none none',
      },
    })

    return () => {
      tween.kill()
      ScrollTrigger.getAll().forEach(st => st.trigger === el && st.kill())
    }
  }, [direction, delay, duration, start])

  const imgProps = fill
    ? { fill: true, sizes: sizes || '100vw' }
    : { width: width || 1200, height: height || 800 }

  return (
    <div ref={wrapperRef} className={className} style={{ overflow: 'hidden' }}>
      <Image
        src={src}
        alt={alt}
        className={imgClassName}
        priority={priority}
        {...imgProps}
      />
    </div>
  )
}
