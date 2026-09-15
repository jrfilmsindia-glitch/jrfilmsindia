'use client'
import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ContentCard from '@/components/streaming/ContentCard'
import { GridSkeleton } from '@/components/streaming/Skeletons'
import type { VideoItem } from '@/components/streaming/ContentCard'

const CATEGORIES = ['All', 'Films', 'Series', 'Shorts', 'Songs'] as const
type Category = typeof CATEGORIES[number]

const CAT_MAP: Record<string, string> = {
  Films: 'films', Series: 'series', Shorts: 'shorts', Songs: 'songs',
}

export default function SearchPage() {
  const searchParams = useSearchParams()
  const q = searchParams.get('q') || ''
  const [results, setResults]           = useState<VideoItem[]>([])
  const [loading, setLoading]           = useState(false)
  const [activeCategory, setActiveCategory] = useState<Category>('All')

  useEffect(() => {
    setActiveCategory('All')
    if (!q.trim()) { setResults([]); setLoading(false); return }
    setLoading(true)
    fetch(`/api/search?q=${encodeURIComponent(q)}`)
      .then(r => r.json())
      .then(d => { setResults(d.data || []); setLoading(false) })
      .catch(() => setLoading(false))
  }, [q])

  const filtered = activeCategory === 'All'
    ? results
    : results.filter(v => v.category === CAT_MAP[activeCategory])

  return (
    <main className="min-h-screen bg-[#0a0a0f] pb-mobile-nav">
      <Navbar />

      <div className="pt-20 pb-16 px-4 md:px-10">
        {/* Header */}
        <div className="pt-6 mb-6">
          <h1 className="text-white text-2xl md:text-4xl font-bold">
            {q ? `"${q}"` : 'Search'}
          </h1>
          <p className="text-zinc-500 text-sm mt-1">
            {loading ? 'Searching…' : q ? `${results.length} result${results.length !== 1 ? 's' : ''}` : 'Type something to search'}
          </p>
        </div>

        {/* Category filters — shown only when there are results */}
        {!loading && results.length > 0 && (
          <div className="flex gap-1.5 flex-wrap mb-6">
            {CATEGORIES.map((cat) => {
              const count = cat === 'All'
                ? results.length
                : results.filter(v => v.category === CAT_MAP[cat]).length
              if (count === 0 && cat !== 'All') return null
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-150 ${
                    activeCategory === cat
                      ? 'bg-violet-600 text-white'
                      : 'bg-white/8 text-zinc-400 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  {cat}
                  {count > 0 && <span className="ml-1 opacity-60 text-xs">({count})</span>}
                </button>
              )
            })}
          </div>
        )}

        {/* Loading */}
        {loading && <GridSkeleton count={10} />}

        {/* No query */}
        {!loading && !q && (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-8 h-8 text-zinc-600">
                <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-zinc-400 text-base font-medium">Search for films, series, music &amp; more</p>
          </div>
        )}

        {/* Empty state */}
        {!loading && q && results.length === 0 && (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-8 h-8 text-zinc-600">
                <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-zinc-400 text-base font-medium mb-1">No results for &ldquo;{q}&rdquo;</p>
            <p className="text-zinc-600 text-sm">Try different keywords or browse our collection</p>
            <Link
              href="/explore"
              className="mt-5 inline-flex items-center gap-2 bg-violet-600/20 text-violet-400 border border-violet-500/30 px-5 py-2.5 rounded-full text-sm font-medium hover:bg-violet-600/30 transition-colors"
            >
              Browse All Videos
            </Link>
          </div>
        )}

        {/* Category empty */}
        {!loading && results.length > 0 && filtered.length === 0 && (
          <div className="py-16 text-center text-zinc-500 text-sm">
            No {activeCategory.toLowerCase()} in these results.
          </div>
        )}

        {/* Results grid — orientation-aware */}
        {!loading && filtered.length > 0 && (() => {
          const vertical  = filtered.filter(v => v.orientation === 'vertical')
          const landscape = filtered.filter(v => v.orientation !== 'vertical')
          const mixed = vertical.length > 0 && landscape.length > 0

          if (mixed) {
            return (
              <div className="space-y-8">
                {landscape.length > 0 && (
                  <div>
                    {vertical.length > 0 && <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-3">Videos</p>}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
                      {landscape.map(v => <ContentCard key={v.id} video={v} variant="landscape" simple />)}
                    </div>
                  </div>
                )}
                {vertical.length > 0 && (
                  <div>
                    <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-3">Shorts &amp; Reels</p>
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-2.5">
                      {vertical.map(v => <ContentCard key={v.id} video={v} variant="short" simple />)}
                    </div>
                  </div>
                )}
              </div>
            )
          }

          const isAllVertical = vertical.length === filtered.length
          return (
            <div className={`grid gap-3 ${
              isAllVertical
                ? 'grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8'
                : 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6'
            }`}>
              {filtered.map(v => (
                <ContentCard key={v.id} video={v} variant={isAllVertical ? 'short' : 'landscape'} simple />
              ))}
            </div>
          )
        })()}
      </div>

      <Footer />
    </main>
  )
}
