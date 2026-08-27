'use client'
/**
 * WatchPlayer — click-to-play YouTube embed with cinematic poster.
 * Shows the video thumbnail as a poster. On click, replaces with
 * the YouTube iframe. This improves load performance and looks more
 * intentional than an autoloading embed.
 */
import { useState } from 'react'
import Image from 'next/image'

interface WatchPlayerProps {
  youtubeId: string
  title: string
  thumbnail: string
  orientation?: 'landscape' | 'vertical'
}

export default function WatchPlayer({ youtubeId, title, thumbnail, orientation = 'landscape' }: WatchPlayerProps) {
  const [playing, setPlaying] = useState(false)

  const aspectClass = orientation === 'vertical' ? 'aspect-[9/16] max-w-sm mx-auto' : 'aspect-video w-full'

  if (playing) {
    return (
      <div className={`${aspectClass} rounded-xl overflow-hidden bg-black`}>
        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="w-full h-full"
        />
      </div>
    )
  }

  return (
    <div
      className={`${aspectClass} rounded-xl overflow-hidden bg-black relative group cursor-pointer`}
      onClick={() => setPlaying(true)}
      role="button"
      aria-label={`Play ${title}`}
      tabIndex={0}
      onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && setPlaying(true)}
    >
      {/* Poster image */}
      {thumbnail && (
        <Image
          src={thumbnail}
          alt={title}
          fill
          sizes="(max-width: 1024px) 100vw, 75vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          priority
        />
      )}

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors duration-300" />

      {/* Play button */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          {/* Pulse ring */}
          <div className="absolute inset-0 rounded-full bg-white/20 scale-110 group-hover:scale-125 transition-transform duration-500" />
          {/* Button */}
          <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full bg-white flex items-center justify-center shadow-2xl group-hover:scale-105 transition-transform duration-300">
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-7 h-7 md:w-9 md:h-9 text-[#0a0710] ml-1">
              <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"/>
            </svg>
          </div>
        </div>
      </div>

      {/* YouTube watermark hint */}
      <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <span className="text-white/50 text-[10px] tracking-wide">YouTube</span>
      </div>
    </div>
  )
}
