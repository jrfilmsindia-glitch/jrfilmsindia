'use client'
/**
 * ContentRail — horizontal scrolling content row.
 * Netflix/Prime-style with arrow navigation, touch scroll, lazy load.
 */
import Link from 'next/link'
import { useRef, useState, useEffect, useCallback } from 'react'
import ContentCard, { VideoItem } from './ContentCard'

type CardVariant = 'landscape' | 'poster' | 'short' | 'music'

interface ContentRailProps {
  title?: string
  subtitle?: string
  videos: VideoItem[]
  seeAllHref?: string
  variant?: CardVariant
  /** Show skeletons while loading */
  loading?: boolean
  skeletonCount?: number
}

function ArrowBtn({ dir, onClick, visible }: { dir: 'left' | 'right'; onClick: () => void; visible: boolean }) {
  return (
    <button
      onClick={onClick}
      aria-label={dir === 'left' ? 'Scroll left' : 'Scroll right'}
      className={`
        hidden md:flex absolute top-1/2 -translate-y-1/2 z-20
        ${dir === 'left' ? '-left-4' : '-right-4'}
        w-10 h-10 rounded-full bg-black/80 backdrop-blur-sm border border-white/10
        items-center justify-center text-white
        hover:bg-black/95 hover:border-white/30 hover:scale-110
        transition-all duration-150
        ${visible ? 'opacity-100' : 'opacity-0 pointer-events-none'}
      `}
    >
      <svg viewBox="0 0 20 20" fill="currentColor" className={`w-4 h-4 ${dir === 'left' ? 'rotate-180' : ''}`}>
        <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
      </svg>
    </button>
  )
}

function RailSkeleton({ variant = 'landscape', count = 6 }: { variant?: CardVariant; count?: number }) {
  const aspects: Record<string, string> = {
    landscape: 'aspect-video w-[240px] md:w-[280px]',
    poster:    'aspect-[2/3] w-[140px] md:w-[160px]',
    short:     'aspect-[9/16] w-[110px] md:w-[130px]',
    music:     'aspect-[4/3] w-[160px] md:w-[180px]',
  }
  const cls = aspects[variant] || aspects.landscape
  return (
    <div className="flex gap-2.5 overflow-hidden">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={`flex-shrink-0 ${cls} skeleton rounded-[4px]`} />
      ))}
    </div>
  )
}

export default function ContentRail({
  title,
  subtitle,
  videos,
  seeAllHref,
  variant = 'landscape',
  loading = false,
  skeletonCount = 6,
}: ContentRailProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft,  setCanScrollLeft]  = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  const checkScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 8)
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8)
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    checkScroll()
    el.addEventListener('scroll', checkScroll, { passive: true })
    const ro = new ResizeObserver(checkScroll)
    ro.observe(el)
    return () => { el.removeEventListener('scroll', checkScroll); ro.disconnect() }
  }, [checkScroll, videos])

  function scroll(dir: 'left' | 'right') {
    const el = scrollRef.current
    if (!el) return
    const amount = el.clientWidth * 0.75
    el.scrollBy({ left: dir === 'right' ? amount : -amount, behavior: 'smooth' })
  }

  if (!loading && videos.length === 0) return null

  return (
    <section className="py-2 md:py-3">
      {/* Header — only shown when title is provided */}
      {title && (
        <div className="flex items-center justify-between px-4 md:px-10 mb-3">
          <div>
            <h2 className="text-white text-base md:text-lg font-bold tracking-tight">{title}</h2>
            {subtitle && <p className="text-zinc-500 text-xs mt-0.5">{subtitle}</p>}
          </div>
          {seeAllHref && !loading && (
            <Link
              href={seeAllHref}
              className="text-zinc-400 hover:text-white text-xs font-semibold transition-colors duration-150 flex items-center gap-1 group"
            >
              See all
              <svg viewBox="0 0 16 16" fill="currentColor" className="w-3 h-3 group-hover:translate-x-0.5 transition-transform">
                <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/>
              </svg>
            </Link>
          )}
        </div>
      )}

      {/* Rail */}
      <div className="relative group/rail">
        {!loading && (
          <>
            <ArrowBtn dir="left"  onClick={() => scroll('left')}  visible={canScrollLeft} />
            <ArrowBtn dir="right" onClick={() => scroll('right')} visible={canScrollRight} />
          </>
        )}

        <div
          ref={scrollRef}
          className="rail-scroll scrollbar-hide px-4 md:px-10"
        >
          {loading ? (
            <RailSkeleton variant={variant} count={skeletonCount} />
          ) : (
            videos.map((video) => (
              <ContentCard key={video.id} video={video} variant={variant} />
            ))
          )}
        </div>
      </div>
    </section>
  )
}
