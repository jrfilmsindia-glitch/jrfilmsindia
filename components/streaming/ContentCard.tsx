'use client'
/**
 * ContentCard — reusable streaming content card.
 * Variants: 'landscape' (16:9) | 'poster' (2:3) | 'short' (9:16) | 'music' (4:3)
 */
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import WatchlistButton from '@/components/WatchlistButton'

export interface VideoItem {
  id: number | string
  title: string
  description?: string
  thumbnail_url?: string | null
  category?: string
  series_name?: string | null
  episode_number?: number | null
  orientation?: string
  view_count?: number
  year?: number | null
  duration?: string | null
  featured?: boolean
  created_at?: string
}

type CardVariant = 'landscape' | 'poster' | 'short' | 'music'

interface ContentCardProps {
  video: VideoItem
  variant?: CardVariant
  /** suppress the hover info panel */
  simple?: boolean
  priority?: boolean
}

const CATEGORY_LABELS: Record<string, string> = {
  films: 'Film',
  series: 'Series',
  shorts: 'Short',
  songs: 'Music',
  reels: 'Reel',
}

const CATEGORY_COLORS: Record<string, string> = {
  films: 'bg-violet-600/80',
  series: 'bg-blue-600/80',
  shorts: 'bg-pink-600/80',
  songs: 'bg-amber-600/80',
  reels: 'bg-rose-600/80',
}

function PlayIcon() {
  return (
    <div className="w-11 h-11 rounded-full bg-white/95 flex items-center justify-center shadow-2xl">
      <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-black ml-0.5">
        <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
      </svg>
    </div>
  )
}

function Thumbnail({ src, alt, category, priority }: { src?: string | null; alt: string; category?: string; priority?: boolean }) {
  const [error, setError] = useState(false)

  if (!src || error) {
    const gradients: Record<string, string> = {
      films:  'from-violet-950 to-slate-900',
      series: 'from-blue-950 to-slate-900',
      shorts: 'from-pink-950 to-slate-900',
      songs:  'from-amber-950 to-slate-900',
      reels:  'from-rose-950 to-slate-900',
    }
    const icons: Record<string, string> = {
      films: '🎬', series: '📺', shorts: '📱', songs: '🎵', reels: '🎞️',
    }
    const grad = gradients[category || ''] || 'from-zinc-900 to-black'
    const icon = icons[category || ''] || '▶'
    return (
      <div className={`absolute inset-0 bg-gradient-to-b ${grad} flex flex-col items-center justify-center gap-2`}>
        <span className="text-2xl opacity-60">{icon}</span>
        <p className="text-white/30 text-[10px] text-center px-3 line-clamp-2">{alt}</p>
      </div>
    )
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      className="object-cover object-top"
      sizes="(max-width: 768px) 50vw, 300px"
      priority={priority}
      onError={() => setError(true)}
    />
  )
}

/* ── Width/aspect map ────────────────────────────────────────────────────── */
const VARIANT_CONFIG = {
  landscape: { aspect: 'aspect-video',    width: 'w-[240px] md:w-[280px] lg:w-[300px]' },
  poster:    { aspect: 'aspect-[2/3]',    width: 'w-[140px] md:w-[160px] lg:w-[180px]' },
  short:     { aspect: 'aspect-[9/16]',   width: 'w-[110px] md:w-[130px] lg:w-[140px]' },
  music:     { aspect: 'aspect-[4/3]',    width: 'w-[160px] md:w-[180px] lg:w-[200px]' },
}

export default function ContentCard({ video, variant = 'landscape', simple = false, priority = false }: ContentCardProps) {
  const { aspect, width } = VARIANT_CONFIG[variant]
  const label = CATEGORY_LABELS[video.category || ''] || video.category || ''
  const badgeColor = CATEGORY_COLORS[video.category || ''] || 'bg-zinc-700/80'

  const isNew = video.created_at
    ? Date.now() - new Date(video.created_at).getTime() < 7 * 24 * 60 * 60 * 1000
    : false

  return (
    <div className={`flex-shrink-0 ${width} group`}>
      <Link href={`/watch/${video.id}`} className="block">
        {/* Thumbnail container */}
        <div className={`relative ${aspect} rounded-[3px] overflow-hidden bg-zinc-900 transition-transform duration-200 group-hover:scale-[1.03] group-hover:ring-1 group-hover:ring-white/20`}>
          <Thumbnail src={video.thumbnail_url} alt={video.title} category={video.category} priority={priority} />

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-200 flex items-center justify-center">
            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 scale-90 group-hover:scale-100 transition-transform">
              <PlayIcon />
            </div>
          </div>

          {/* NEW badge */}
          {isNew && (
            <div className="absolute top-1.5 left-1.5 bg-violet-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-sm tracking-widest uppercase">
              NEW
            </div>
          )}

          {/* Category badge — only on hover for landscape/poster, always visible for short */}
          {label && (
            <div className={`absolute top-1.5 right-1.5 ${badgeColor} text-white text-[9px] font-semibold px-1.5 py-0.5 rounded-sm uppercase tracking-wide backdrop-blur-sm
              ${variant === 'short' ? '' : 'opacity-0 group-hover:opacity-100 transition-opacity duration-150'}`}
            >
              {label}
            </div>
          )}

          {/* Watchlist button on hover (landscape/poster only) */}
          {!simple && variant !== 'short' && (
            <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
              <WatchlistButton videoId={String(video.id)} compact />
            </div>
          )}
        </div>
      </Link>

      {/* Card info — below thumbnail (landscape/poster/music) */}
      {variant !== 'short' && (
        <div className="mt-2 px-0.5">
          <p className="text-white text-[13px] font-medium line-clamp-1 group-hover:text-violet-300 transition-colors duration-150">
            {video.title}
          </p>
          <div className="flex items-center gap-1.5 mt-0.5">
            {video.series_name && (
              <span className="text-zinc-500 text-[11px] line-clamp-1">{video.series_name}</span>
            )}
            {video.episode_number && !video.series_name && (
              <span className="text-zinc-500 text-[11px]">Ep {video.episode_number}</span>
            )}
            {video.year && (
              <span className="text-zinc-600 text-[11px]">{video.year}</span>
            )}
            {video.duration && (
              <span className="text-zinc-600 text-[11px]">· {video.duration}</span>
            )}
          </div>
        </div>
      )}

      {/* Short card: just title below */}
      {variant === 'short' && (
        <p className="mt-1.5 px-0.5 text-zinc-400 text-[11px] line-clamp-1 group-hover:text-white transition-colors">
          {video.title}
        </p>
      )}
    </div>
  )
}
