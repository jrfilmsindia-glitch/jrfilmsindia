'use client'

import { useState, useEffect } from 'react'

interface WatchlistButtonProps {
  videoId: string
  /** Small icon-only button for card hover overlays */
  compact?: boolean
  /** Large hero-style button (white background) */
  heroStyle?: boolean
}

export default function WatchlistButton({ videoId, compact, heroStyle }: WatchlistButtonProps) {
  const [inWatchlist, setInWatchlist] = useState(false)

  useEffect(() => {
    try {
      const wl: string[] = JSON.parse(localStorage.getItem('jrf_watchlist') || localStorage.getItem('watchlist') || '[]')
      setInWatchlist(wl.includes(videoId))
    } catch {}
  }, [videoId])

  function toggleWatchlist() {
    try {
      const wl: string[] = JSON.parse(localStorage.getItem('jrf_watchlist') || localStorage.getItem('watchlist') || '[]')
      const updated = wl.includes(videoId)
        ? wl.filter((id) => id !== videoId)
        : [...wl, videoId]
      localStorage.setItem('jrf_watchlist', JSON.stringify(updated))
      localStorage.setItem('watchlist', JSON.stringify(updated))
      setInWatchlist(!inWatchlist)
    } catch {}
  }

  // Compact: small icon-only button (for card hover)
  if (compact) {
    return (
      <button
        onClick={(e) => { e.preventDefault(); toggleWatchlist() }}
        aria-label={inWatchlist ? 'Remove from My List' : 'Add to My List'}
        className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors duration-150 ${
          inWatchlist ? 'bg-violet-600 text-white' : 'bg-black/70 text-white/70 hover:text-white hover:bg-black/90'
        }`}
      >
        {inWatchlist ? (
          <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5">
            <path fillRule="evenodd" d="M12.416 3.376a.75.75 0 01.208 1.04l-5 7.5a.75.75 0 01-1.154.114l-3-3a.75.75 0 011.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 011.04-.207z" clipRule="evenodd" />
          </svg>
        ) : (
          <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5">
            <path d="M8.75 3.75a.75.75 0 00-1.5 0v3.5h-3.5a.75.75 0 000 1.5h3.5v3.5a.75.75 0 001.5 0v-3.5h3.5a.75.75 0 000-1.5h-3.5v-3.5z" />
          </svg>
        )}
      </button>
    )
  }

  // Hero style: larger button matching Play button
  if (heroStyle) {
    return (
      <button
        onClick={toggleWatchlist}
        aria-label={inWatchlist ? 'Remove from My List' : 'Add to My List'}
        className={`inline-flex items-center gap-2 font-bold px-6 py-3 rounded-lg text-sm md:text-base transition-colors duration-150 ${
          inWatchlist
            ? 'bg-violet-600/90 hover:bg-violet-600 text-white'
            : 'bg-zinc-700/80 hover:bg-zinc-600/80 text-white backdrop-blur-sm'
        }`}
      >
        {inWatchlist ? (
          <>
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
              <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
            </svg>
            In My List
          </>
        ) : (
          <>
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
              <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
            </svg>
            My List
          </>
        )}
      </button>
    )
  }

  // Default: standard button (watch page, watchlist page)
  return (
    <button
      onClick={toggleWatchlist}
      className={`flex-shrink-0 inline-flex items-center gap-1.5 font-semibold px-4 py-2.5 rounded-lg text-sm transition-colors duration-150 ${
        inWatchlist
          ? 'bg-violet-600/20 text-violet-400 border border-violet-600/30 hover:bg-violet-600/30'
          : 'bg-white/8 text-zinc-300 border border-white/10 hover:bg-white/15 hover:text-white'
      }`}
    >
      {inWatchlist ? (
        <>
          <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
            <path fillRule="evenodd" d="M12.416 3.376a.75.75 0 01.208 1.04l-5 7.5a.75.75 0 01-1.154.114l-3-3a.75.75 0 011.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 011.04-.207z" clipRule="evenodd" />
          </svg>
          In My List
        </>
      ) : (
        <>
          <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
            <path d="M8.75 3.75a.75.75 0 00-1.5 0v3.5h-3.5a.75.75 0 000 1.5h3.5v3.5a.75.75 0 001.5 0v-3.5h3.5a.75.75 0 000-1.5h-3.5v-3.5z" />
          </svg>
          + My List
        </>
      )}
    </button>
  )
}
