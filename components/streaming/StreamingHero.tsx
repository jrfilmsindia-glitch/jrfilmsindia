'use client'
/**
 * StreamingHero — Netflix/Prime-style featured content hero.
 * Shows backdrop image, title, description, Play + My List buttons.
 * Supports multiple featured videos (carousel dots).
 */
import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect, useCallback } from 'react'
import WatchlistButton from '@/components/WatchlistButton'
import type { VideoItem } from './ContentCard'

interface StreamingHeroProps {
  videos: VideoItem[]
}

const CATEGORY_LABELS: Record<string, string> = {
  films: 'Film',
  series: 'Series',
  shorts: 'Short',
  songs: 'Music Video',
  reels: 'Reel',
}

function HeroSkeleton() {
  return (
    <div className="relative w-full h-[56vh] md:h-[70vh] lg:h-[76vh] bg-zinc-900 overflow-hidden">
      <div className="skeleton absolute inset-0" />
      <div className="absolute bottom-0 left-0 right-0 p-8 md:p-14 space-y-3">
        <div className="skeleton h-4 w-24 rounded" />
        <div className="skeleton h-12 w-72 rounded" />
        <div className="skeleton h-4 w-96 rounded" />
        <div className="skeleton h-4 w-80 rounded" />
        <div className="flex gap-3 mt-4">
          <div className="skeleton h-12 w-32 rounded-lg" />
          <div className="skeleton h-12 w-32 rounded-lg" />
        </div>
      </div>
    </div>
  )
}

export default function StreamingHero({ videos }: StreamingHeroProps) {
  const [current, setCurrent] = useState(0)
  const [fading, setFading] = useState(false)

  const go = useCallback((index: number) => {
    if (index === current) return
    setFading(true)
    setTimeout(() => {
      setCurrent(index)
      setFading(false)
    }, 300)
  }, [current])

  // Auto-rotate every 8s
  useEffect(() => {
    if (videos.length <= 1) return
    const timer = setInterval(() => {
      go((current + 1) % videos.length)
    }, 8000)
    return () => clearInterval(timer)
  }, [current, videos.length, go])

  if (!videos.length) return <HeroSkeleton />

  const video = videos[current]

  return (
    <div className="relative w-full h-[56vh] md:h-[70vh] lg:h-[76vh] overflow-hidden select-none">
      {/* Background */}
      <div
        className={`absolute inset-0 transition-opacity duration-300 ${fading ? 'opacity-0' : 'opacity-100'}`}
      >
        {video.thumbnail_url ? (
          <Image
            src={video.thumbnail_url}
            alt={video.title}
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-violet-950 via-zinc-900 to-black" />
        )}
      </div>

      {/* Gradient overlays — heavy bottom gradient for readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f]/80 via-[#0a0a0f]/20 to-transparent" />

      {/* Content */}
      <div
        className={`absolute bottom-0 left-0 right-0 px-4 md:px-10 pb-10 md:pb-14 max-w-2xl transition-opacity duration-300 ${fading ? 'opacity-0' : 'opacity-100'}`}
      >
        {/* Category badge */}
        {video.category && (
          <div className="inline-flex items-center gap-1.5 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
            <span className="text-violet-300 text-xs font-bold tracking-widest uppercase">
              {CATEGORY_LABELS[video.category] || video.category}
            </span>
          </div>
        )}

        {/* Title */}
        <h1 className="text-white font-bold text-3xl md:text-5xl lg:text-6xl leading-tight tracking-tight mb-3">
          {video.title}
        </h1>

        {/* Meta */}
        {(video.year || video.duration || video.series_name) && (
          <div className="flex items-center gap-2 text-zinc-400 text-sm mb-3">
            {video.year && <span>{video.year}</span>}
            {video.duration && <><span className="w-1 h-1 rounded-full bg-zinc-600" /><span>{video.duration}</span></>}
            {video.series_name && <><span className="w-1 h-1 rounded-full bg-zinc-600" /><span>{video.series_name}</span></>}
          </div>
        )}

        {/* Description */}
        {video.description && (
          <p className="text-zinc-300 text-sm md:text-base leading-relaxed mb-6 line-clamp-3 max-w-lg">
            {video.description}
          </p>
        )}

        {/* CTAs */}
        <div className="flex items-center gap-3 flex-wrap">
          <Link
            href={`/watch/${video.id}`}
            className="inline-flex items-center gap-2 bg-white hover:bg-zinc-100 text-black font-bold px-6 py-3 rounded-lg text-sm md:text-base transition-colors duration-150 shadow-xl"
          >
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
              <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
            </svg>
            Play
          </Link>

          <WatchlistButton videoId={String(video.id)} heroStyle />

          {video.description && (
            <Link
              href={`/watch/${video.id}`}
              className="hidden md:inline-flex items-center gap-2 bg-zinc-700/80 hover:bg-zinc-600/80 text-white font-semibold px-6 py-3 rounded-lg text-sm backdrop-blur-sm transition-colors duration-150"
            >
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z" clipRule="evenodd" />
              </svg>
              More Info
            </Link>
          )}
        </div>
      </div>

      {/* Carousel dots */}
      {videos.length > 1 && (
        <div className="absolute bottom-4 right-4 md:bottom-8 md:right-10 flex items-center gap-1.5">
          {videos.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`rounded-full transition-all duration-300 ${
                i === current
                  ? 'w-6 h-1.5 bg-white'
                  : 'w-1.5 h-1.5 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      )}

      {/* Carousel prev/next arrows */}
      {videos.length > 1 && (
        <>
          <button
            onClick={() => go((current - 1 + videos.length) % videos.length)}
            className="hidden md:flex absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 border border-white/10 items-center justify-center text-white hover:bg-black/90 transition-colors"
            aria-label="Previous"
          >
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 rotate-180">
              <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
            </svg>
          </button>
          <button
            onClick={() => go((current + 1) % videos.length)}
            className="hidden md:flex absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 border border-white/10 items-center justify-center text-white hover:bg-black/90 transition-colors"
            aria-label="Next"
          >
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
              <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
            </svg>
          </button>
        </>
      )}
    </div>
  )
}
