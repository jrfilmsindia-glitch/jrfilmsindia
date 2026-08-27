'use client'
import { useReveal } from '@/hooks/useReveal'
import Link from 'next/link'
import Image from 'next/image'

interface Video {
  id: string
  title: string
  thumbnail_url: string
  category: string
  description?: string
  view_count?: number
  series_name?: string
}

const CAT_LABEL: Record<string, string> = {
  films: 'Film', series: 'Series', shorts: 'Short', songs: 'Music Video', reels: 'Reel',
}

function CinematicCard({ video, large = false }: { video: Video; large?: boolean }) {
  const ref = useReveal<HTMLDivElement>()
  const aspectClass = large ? 'aspect-[16/9] md:aspect-[21/9]' : 'aspect-[16/9]'

  return (
    <div ref={ref} className="reveal-up">
      <Link href={`/watch/${video.id}`} className="group block">
        <div className={`relative ${aspectClass} bg-[#0d0b18] rounded-2xl overflow-hidden mb-5`}>
          <Image
            src={video.thumbnail_url}
            alt={video.title}
            fill
            sizes={large ? '100vw' : '(max-width:768px) 100vw, 50vw'}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          <div className="absolute top-5 left-5">
            <span className="text-label text-white/70 bg-black/40 backdrop-blur-sm border border-white/10 px-3 py-1.5 rounded-full">
              {CAT_LABEL[video.category] || video.category}
            </span>
          </div>
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-16 h-16 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center">
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-7 h-7 text-white ml-1">
                <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"/>
              </svg>
            </div>
          </div>
        </div>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-white font-bold text-lg md:text-xl leading-snug mb-1 group-hover:text-purple-300 transition-colors duration-200">
              {video.series_name || video.title}
            </h3>
            {video.description && (
              <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 max-w-xl">{video.description}</p>
            )}
          </div>
          <span className="flex-shrink-0 flex items-center gap-1.5 text-purple-400 text-sm font-semibold group-hover:gap-2.5 transition-all duration-200 pt-0.5">
            Watch
            <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5">
              <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/>
            </svg>
          </span>
        </div>
      </Link>
    </div>
  )
}

export default function SelectedWork({ videos }: { videos: Video[] }) {
  const headerRef = useReveal<HTMLDivElement>()

  if (!videos.length) return null
  const [first, ...rest] = videos

  return (
    <section className="py-20 md:py-32 px-6 md:px-12 lg:px-20 bg-[#080610]">
      <div className="max-w-6xl mx-auto">
        <div ref={headerRef} className="reveal-up flex items-end justify-between mb-12 md:mb-16">
          <div>
            <p className="text-label text-purple-400 mb-3">Selected Work</p>
            <h2 className="text-cinematic text-white text-fluid-xl">Our Projects</h2>
          </div>
          <Link href="/our-work" className="hidden md:flex items-center gap-2 text-gray-400 hover:text-white text-sm font-semibold transition-colors duration-200">
            All projects
            <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5">
              <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/>
            </svg>
          </Link>
        </div>

        {first && <div className="mb-10 md:mb-12"><CinematicCard video={first} large /></div>}

        {rest.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            {rest.slice(0, 4).map(v => <CinematicCard key={v.id} video={v} />)}
          </div>
        )}

        <div className="mt-10 md:hidden">
          <Link href="/our-work" className="flex items-center gap-2 text-purple-400 text-sm font-semibold">
            See all projects
            <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5">
              <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
