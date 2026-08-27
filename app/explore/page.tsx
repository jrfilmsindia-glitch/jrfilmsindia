'use client'
import { useState, useMemo } from 'react'
import { useEffect } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ContentCard from '@/components/streaming/ContentCard'
import { GridSkeleton } from '@/components/streaming/Skeletons'
import type { VideoItem } from '@/components/streaming/ContentCard'

const FILTERS = [
  { value: 'all',    label: 'All' },
  { value: 'films',  label: 'Films' },
  { value: 'series', label: 'Series' },
  { value: 'shorts', label: 'Shorts' },
  { value: 'songs',  label: 'Music' },
  { value: 'reels',  label: 'Reels' },
]

const SORTS = [
  { value: 'newest', label: 'Newest' },
  { value: 'popular', label: 'Most Viewed' },
  { value: 'oldest', label: 'Oldest' },
]

function cardVariant(cat: string): 'landscape' | 'short' {
  return (cat === 'shorts' || cat === 'reels') ? 'short' : 'landscape'
}

export default function ExplorePage() {
  const [videos, setVideos]   = useState<VideoItem[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter]   = useState('all')
  const [sort, setSort]       = useState('newest')
  const [page, setPage]       = useState(1)
  const PER_PAGE = 24

  useEffect(() => {
    fetch('/api/list-videos')
      .then(r => r.json())
      .then(d => { setVideos(d.data || []); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const filtered = useMemo(() => {
    let v = filter === 'all' ? videos : videos.filter(x => x.category === filter)
    if (sort === 'newest')  v = [...v].sort((a, b) => new Date(b.created_at||0).getTime() - new Date(a.created_at||0).getTime())
    if (sort === 'oldest')  v = [...v].sort((a, b) => new Date(a.created_at||0).getTime() - new Date(b.created_at||0).getTime())
    if (sort === 'popular') v = [...v].sort((a, b) => (b.view_count||0) - (a.view_count||0))
    return v
  }, [videos, filter, sort])

  const paginated = filtered.slice(0, page * PER_PAGE)
  const hasMore   = paginated.length < filtered.length

  return (
    <main className="min-h-screen bg-[#0a0a0f] pb-mobile-nav">
      <Navbar />
      <div className="pt-20 px-4 md:px-10 pb-12">

        {/* Header */}
        <div className="mb-6 pt-4">
          <h1 className="text-white text-3xl md:text-4xl font-bold">Explore</h1>
          <p className="text-zinc-500 text-sm mt-1">
            {loading ? '…' : `${filtered.length} title${filtered.length !== 1 ? 's' : ''}`}
          </p>
        </div>

        {/* Filters + Sort */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          {/* Category filter */}
          <div className="flex gap-1.5 flex-wrap">
            {FILTERS.map(f => (
              <button
                key={f.value}
                onClick={() => { setFilter(f.value); setPage(1) }}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-150 ${
                  filter === f.value
                    ? 'bg-violet-600 text-white'
                    : 'bg-white/8 text-zinc-400 hover:bg-white/15 hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="sm:ml-auto">
            <select
              value={sort}
              onChange={e => { setSort(e.target.value); setPage(1) }}
              className="bg-zinc-800 border border-white/10 text-zinc-300 text-sm rounded-lg px-3 py-1.5 outline-none focus:border-violet-500 transition-colors"
            >
              {SORTS.map(s => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <GridSkeleton count={24} />
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <p className="text-zinc-500 text-lg font-medium">Nothing here yet</p>
            <p className="text-zinc-600 text-sm mt-1">Try a different filter</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
              {paginated.map(video => (
                <ContentCard
                  key={video.id}
                  video={video}
                  variant={cardVariant(video.category || '')}
                  simple
                />
              ))}
            </div>

            {/* Load more */}
            {hasMore && (
              <div className="mt-8 flex justify-center">
                <button
                  onClick={() => setPage(p => p + 1)}
                  className="px-8 py-3 bg-white/8 hover:bg-white/15 text-white text-sm font-medium rounded-lg transition-colors duration-150"
                >
                  Load More
                </button>
              </div>
            )}
          </>
        )}
      </div>
      <Footer />
    </main>
  )
}
