'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ContentCard from '@/components/streaming/ContentCard'
import { GridSkeleton } from '@/components/streaming/Skeletons'
import type { VideoItem } from '@/components/streaming/ContentCard'

export default function WatchlistPage() {
  const [videos, setVideos]   = useState<VideoItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const ids: string[] = JSON.parse(
      localStorage.getItem('jrf_watchlist') || localStorage.getItem('watchlist') || '[]'
    )
    if (ids.length === 0) { setLoading(false); return }

    fetch('/api/list-videos')
      .then(r => r.json())
      .then(d => {
        const all: VideoItem[] = d.data || []
        const saved = ids
          .map(id => all.find(v => String(v.id) === String(id)))
          .filter(Boolean) as VideoItem[]
        setVideos(saved)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  function remove(videoId: string) {
    for (const key of ['jrf_watchlist', 'watchlist']) {
      const ids: string[] = JSON.parse(localStorage.getItem(key) || '[]')
      localStorage.setItem(key, JSON.stringify(ids.filter(id => String(id) !== videoId)))
    }
    setVideos(prev => prev.filter(v => String(v.id) !== videoId))
  }

  const vertical  = videos.filter(v => v.orientation === 'vertical')
  const landscape = videos.filter(v => v.orientation !== 'vertical')

  return (
    <main className="min-h-screen bg-[#0a0a0f] pb-mobile-nav">
      <Navbar />

      <div className="pt-20 pb-16 px-4 md:px-10">
        {/* Header */}
        <div className="pt-6 mb-8">
          <p className="text-violet-400 text-[11px] font-bold tracking-[0.25em] uppercase mb-2">JR Films India</p>
          <h1 className="text-white text-3xl md:text-5xl font-extrabold tracking-tight mb-3">My List</h1>
          <p className="text-zinc-500 text-sm">
            {loading ? 'Loading…' : `${videos.length} video${videos.length !== 1 ? 's' : ''} saved`}
          </p>
        </div>

        {loading && <GridSkeleton count={8} />}

        {!loading && videos.length === 0 && (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8 text-zinc-600">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" />
              </svg>
            </div>
            <p className="text-zinc-400 text-base font-medium mb-1">Your list is empty</p>
            <p className="text-zinc-600 text-sm mb-5">Save videos by tapping the bookmark icon on any title</p>
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 bg-violet-600/20 text-violet-400 border border-violet-500/30 px-5 py-2.5 rounded-full text-sm font-medium hover:bg-violet-600/30 transition-colors"
            >
              Browse Videos
            </Link>
          </div>
        )}

        {!loading && videos.length > 0 && (
          <div className="space-y-10">
            {/* Landscape videos */}
            {landscape.length > 0 && (
              <section>
                {vertical.length > 0 && (
                  <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-4">Videos</p>
                )}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
                  {landscape.map(video => (
                    <WatchlistCard key={video.id} video={video} onRemove={remove} />
                  ))}
                </div>
              </section>
            )}

            {/* Vertical / reels */}
            {vertical.length > 0 && (
              <section>
                {landscape.length > 0 && (
                  <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-4">Shorts &amp; Reels</p>
                )}
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-2.5">
                  {vertical.map(video => (
                    <WatchlistCard key={video.id} video={video} onRemove={remove} variant="short" />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>

      <Footer />
    </main>
  )
}

function WatchlistCard({
  video,
  onRemove,
  variant = 'landscape',
}: {
  video: VideoItem
  onRemove: (id: string) => void
  variant?: 'landscape' | 'short'
}) {
  return (
    <div className="relative group/card">
      {/* Remove button — always visible on mobile (no hover on touch) */}
      <button
        onClick={() => onRemove(String(video.id))}
        aria-label="Remove from list"
        className="absolute top-1.5 right-1.5 z-20 w-6 h-6 rounded-full bg-black/80 text-zinc-400 hover:text-white hover:bg-red-600/90 flex items-center justify-center transition-all duration-150
          md:opacity-0 md:group-hover/card:opacity-100"
      >
        <svg viewBox="0 0 16 16" fill="currentColor" className="w-3 h-3">
          <path d="M5.28 4.22a.75.75 0 00-1.06 1.06L6.94 8l-2.72 2.72a.75.75 0 101.06 1.06L8 9.06l2.72 2.72a.75.75 0 101.06-1.06L9.06 8l2.72-2.72a.75.75 0 00-1.06-1.06L8 6.94 5.28 4.22z" />
        </svg>
      </button>
      <ContentCard video={video} variant={variant} simple />
    </div>
  )
}
