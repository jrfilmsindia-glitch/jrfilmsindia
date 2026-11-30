'use client'
import { useState, useMemo, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ContentCard from '@/components/streaming/ContentCard'
import ContentRail from '@/components/streaming/ContentRail'
import { GridSkeleton, RailSkeleton } from '@/components/streaming/Skeletons'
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
  { value: 'newest',  label: 'Newest' },
  { value: 'popular', label: 'Most Viewed' },
  { value: 'oldest',  label: 'Oldest' },
]

function isVertical(v: VideoItem) {
  return v.orientation === 'vertical'
}

/** One representative card per series_name */
function deduplicateSeries(videos: VideoItem[]): VideoItem[] {
  const seen = new Map<string, VideoItem>()
  const standalone: VideoItem[] = []
  for (const v of videos) {
    if (v.series_name) {
      if (!seen.has(v.series_name)) seen.set(v.series_name, { ...v, title: v.series_name })
    } else {
      standalone.push(v)
    }
  }
  return [...Array.from(seen.values()), ...standalone]
}

const PER_PAGE = 24

export default function ExplorePage() {
  const [videos, setVideos]   = useState<VideoItem[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter]   = useState('all')
  const [sort, setSort]       = useState('newest')
  const [page, setPage]       = useState(1)

  useEffect(() => {
    fetch('/api/list-videos')
      .then(r => r.json())
      .then(d => { setVideos(d.data || []); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  // Sort the full video list
  const sorted = useMemo(() => {
    let v = [...videos]
    if (sort === 'newest')  v.sort((a, b) => new Date(b.created_at||0).getTime() - new Date(a.created_at||0).getTime())
    if (sort === 'oldest')  v.sort((a, b) => new Date(a.created_at||0).getTime() - new Date(b.created_at||0).getTime())
    if (sort === 'popular') v.sort((a, b) => (b.view_count||0) - (a.view_count||0))
    return v
  }, [videos, sort])

  // Category buckets (sorted)
  const films         = useMemo(() => sorted.filter(v => v.category === 'films'), [sorted])
  const seriesAll     = useMemo(() => sorted.filter(v => v.category === 'series'), [sorted])
  const seriesUniq    = useMemo(() => deduplicateSeries(seriesAll), [seriesAll])
  const shortsVertical = useMemo(() => sorted.filter(v => (v.category === 'shorts' || v.category === 'reels') && isVertical(v)), [sorted])
  const shortsLandscape = useMemo(() => sorted.filter(v => v.category === 'shorts' && !isVertical(v)), [sorted])
  const music         = useMemo(() => sorted.filter(v => v.category === 'songs'), [sorted])
  const reels         = useMemo(() => sorted.filter(v => v.category === 'reels' && isVertical(v)), [sorted])

  // Filtered grid view (for specific category)
  const filtered = useMemo(() => {
    if (filter === 'all') return []
    return sorted.filter(v => v.category === filter)
  }, [sorted, filter])

  const paginated = filtered.slice(0, page * PER_PAGE)
  const hasMore   = paginated.length < filtered.length

  function gridVariant(): 'landscape' | 'short' {
    if (filter === 'shorts' || filter === 'reels') return 'short'
    return 'landscape'
  }

  const totalForFilter = filter === 'all'
    ? videos.length
    : videos.filter(v => v.category === filter).length

  return (
    <main className="min-h-screen bg-[#0d0d0d] pb-mobile-nav">
      <Navbar />

      <div className="pt-24 pb-16">

        {/* ── Header ── */}
        <div className="px-5 md:px-10 mb-8 pt-4">
          <p className="text-label text-[#c9a84c] mb-2">Original Content &amp; Productions</p>
          <h1 className="text-white text-3xl md:text-5xl font-extrabold tracking-tight">Explore Our Catalogue</h1>
          <p className="text-zinc-400 text-sm mt-2">
            {loading ? 'Loading titles…' : `${totalForFilter} title${totalForFilter !== 1 ? 's' : ''} available`}
          </p>
        </div>

        {/* ── Filters + Sort ── */}
        <div className="flex items-center justify-between gap-3 px-5 md:px-10 mb-10 flex-wrap">
          <div className="flex gap-2 flex-wrap">
            {FILTERS.map(f => (
              <button
                key={f.value}
                onClick={() => { setFilter(f.value); setPage(1) }}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-150 ${
                  filter === f.value
                    ? 'btn-gold shadow-md shadow-yellow-900/20'
                    : 'bg-white/5 border border-white/10 text-zinc-400 hover:border-white/20 hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <select
            value={sort}
            onChange={e => { setSort(e.target.value); setPage(1) }}
            className="bg-[#141414] border border-white/10 text-zinc-300 text-xs rounded-xl px-4 py-2 outline-none focus:border-[#c9a84c] transition-colors"
          >
            {SORTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>

        {/* ── ALL view: categorised sections ── */}
        {filter === 'all' && (
          loading ? (
            <div className="space-y-8">
              <RailSkeleton variant="landscape" count={6} />
              <RailSkeleton variant="short"     count={8} />
            </div>
          ) : (
            <div className="space-y-4">

              {films.length > 0 && (
                <section>
                  <div className="px-5 md:px-10 mb-2">
                    <SectionHeader title="Films" count={films.length} />
                  </div>
                  <div className="px-5 md:px-10">
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
                      {films.map(v => <ContentCard key={v.id} video={v} variant="landscape" simple />)}
                    </div>
                  </div>
                </section>
              )}

              {seriesUniq.length > 0 && (
                <section className="pt-8">
                  <div className="px-5 md:px-10 mb-2">
                    <SectionHeader title="Series" count={seriesUniq.length} />
                  </div>
                  <ContentRail videos={seriesUniq.filter(v => !isVertical(v))} variant="landscape" />
                  {seriesUniq.filter(isVertical).length > 0 && (
                    <ContentRail videos={seriesUniq.filter(isVertical)} variant="short" />
                  )}
                </section>
              )}

              {shortsVertical.length > 0 && (
                <section className="pt-8">
                  <div className="px-5 md:px-10 mb-2">
                    <SectionHeader title="Shorts & Reels" count={shortsVertical.length + reels.length} />
                  </div>
                  <ContentRail videos={shortsVertical} variant="short" />
                </section>
              )}

              {shortsLandscape.length > 0 && (
                <section className="pt-6">
                  <div className="px-5 md:px-10 mb-2">
                    <SectionHeader title="Short Films" count={shortsLandscape.length} />
                  </div>
                  <div className="px-5 md:px-10">
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                      {shortsLandscape.map(v => <ContentCard key={v.id} video={v} variant="landscape" simple />)}
                    </div>
                  </div>
                </section>
              )}

              {music.length > 0 && (
                <section className="pt-8">
                  <div className="px-5 md:px-10 mb-2">
                    <SectionHeader title="Music Videos" count={music.length} />
                  </div>
                  <div className="px-5 md:px-10">
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                      {music.map(v => <ContentCard key={v.id} video={v} variant="landscape" simple />)}
                    </div>
                  </div>
                </section>
              )}

              {videos.length === 0 && (
                <EmptyState />
              )}
            </div>
          )
        )}

        {/* ── FILTERED view: single category grid ── */}
        {filter !== 'all' && (
          <div className="px-5 md:px-10">
            {loading ? (
              <GridSkeleton count={24} />
            ) : filtered.length === 0 ? (
              <EmptyState />
            ) : (
              <>
                <div className={`grid gap-4 ${
                  gridVariant() === 'short'
                    ? 'grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8'
                    : 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6'
                }`}>
                  {paginated.map(video => (
                    <ContentCard
                      key={video.id}
                      video={video}
                      variant={gridVariant()}
                      simple
                    />
                  ))}
                </div>
                {hasMore && (
                  <div className="mt-12 flex justify-center">
                    <button
                      onClick={() => setPage(p => p + 1)}
                      className="px-8 py-3.5 btn-outline-gold text-sm font-semibold rounded-xl"
                    >
                      Load More Titles
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>

      <Footer />
    </main>
  )
}

function SectionHeader({ title, count }: { title: string; count: number }) {
  return (
    <div className="flex items-baseline gap-2 mb-3">
      <h2 className="text-white text-lg font-bold">{title}</h2>
      <span className="text-[#c9a84c] text-xs font-mono font-semibold">({count})</span>
    </div>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center px-4">
      <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8 text-zinc-500">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h1.5C5.496 19.5 6 18.996 6 18.375m-3.75.125V6.375m0 0A1.125 1.125 0 013.375 5.25h17.25c.621 0 1.125.504 1.125 1.125M3.375 6.375h17.25M21 6.375v12M21 18.375c0 .621-.504 1.125-1.125 1.125h-1.5c-.621 0-1.125-.504-1.125-1.125M21 18.375V6.375" />
        </svg>
      </div>
      <p className="text-zinc-300 text-base font-medium">No videos found</p>
      <p className="text-zinc-500 text-xs mt-1">Content will appear here once published</p>
    </div>
  )
}
