'use client'
/**
 * ProjectShowcase — horizontal scroll section (desktop) / vertical (mobile).
 * Uses the HorizontalScroll animation component.
 * Shows all featured videos, or falls back to up to 6 recent videos.
 */
import Link from 'next/link'
import Image from 'next/image'
import HorizontalScroll from '@/components/animations/HorizontalScroll'

interface Video {
  id: string
  title: string
  thumbnail_url: string
  category: string
  series_name?: string
  view_count?: number
}

interface ProjectShowcaseProps {
  videos: Video[]
}

const CAT_LABEL: Record<string, string> = {
  films:  'Film',
  series: 'Series',
  shorts: 'Short',
  songs:  'Music Video',
}

function ShowcaseCard({ video }: { video: Video }) {
  return (
    <Link
      href={`/watch/${video.id}`}
      className="group relative w-full h-full rounded-2xl overflow-hidden bg-[#0d0b18] block"
    >
      <Image
        src={video.thumbnail_url}
        alt={video.series_name || video.title}
        fill
        sizes="75vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
        <span className="text-label text-white/50 mb-2 block">
          {CAT_LABEL[video.category] || video.category}
        </span>
        <h3 className="text-white text-xl md:text-2xl font-bold leading-snug mb-3">
          {video.series_name || video.title}
        </h3>
        <span className="inline-flex items-center gap-2 text-white/60 text-sm font-semibold group-hover:text-purple-300 transition-colors duration-200">
          Watch Project
          <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5">
            <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/>
          </svg>
        </span>
      </div>

      {/* Play button */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="w-14 h-14 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center">
          <svg viewBox="0 0 20 20" fill="currentColor" className="w-6 h-6 text-white ml-0.5">
            <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"/>
          </svg>
        </div>
      </div>
    </Link>
  )
}

export default function ProjectShowcase({ videos }: ProjectShowcaseProps) {
  if (!videos.length) return null

  return (
    <section className="py-16 md:py-24 bg-[#0a0710]">
      {/* Section label */}
      <div className="px-6 md:px-12 lg:px-20 mb-8">
        <p className="text-label text-gray-500">Explore Our Work</p>
      </div>

      {/* Horizontal scroll on desktop, vertical on mobile (handled inside HorizontalScroll) */}
      <HorizontalScroll itemWidth="72vw" gap={24}>
        {videos.map(v => <ShowcaseCard key={v.id} video={v} />)}
      </HorizontalScroll>
    </section>
  )
}
