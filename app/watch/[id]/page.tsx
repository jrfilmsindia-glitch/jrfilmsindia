import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import VideoThumbnail from '@/components/VideoThumbnail'
import ViewTracker from '@/components/ViewTracker'
import ShareButton from '@/components/ShareButton'
import WatchlistButton from '@/components/WatchlistButton'
import LikeButton from '@/components/LikeButton'
import AutoPlayNext from '@/components/AutoPlayNext'
import WatchPlayer from '@/components/WatchPlayer'
import ContentCard from '@/components/streaming/ContentCard'
import { createClient } from '@supabase/supabase-js'
import type { Metadata } from 'next'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL as string,
  process.env.SUPABASE_SECRET_KEY as string
)

export const revalidate = 0

function formatViews(count: number) {
  if (count >= 1000000) return (count / 1000000).toFixed(1) + 'M'
  if (count >= 1000) return (count / 1000).toFixed(1) + 'K'
  return count.toString()
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const { data: video } = await supabase.from('videos').select('*').eq('id', id).single()

  if (!video) return { title: 'Video Not Found - JR Films India' }

  const cleanTitle  = video.title.split('|')[0].trim()
  const pageTitle   = `${cleanTitle} - JR Films India`
  const description = video.description?.slice(0, 160) || `Watch ${cleanTitle} on JR Films India.`

  return {
    title: pageTitle,
    description,
    openGraph: {
      title: pageTitle,
      description,
      images: video.thumbnail_url ? [video.thumbnail_url] : [],
      type: 'video.other',
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description,
      images: video.thumbnail_url ? [video.thumbnail_url] : [],
    },
  }
}

const CAT_LABEL: Record<string, string> = {
  films:  'Film',
  series: 'Series',
  shorts: 'Short',
  songs:  'Music Video',
  reels:  'Reel',
}

export default async function WatchPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  const { data: video } = await supabase
    .from('videos')
    .select('*')
    .eq('id', id)
    .single()

  if (!video) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <p className="text-white text-xl font-bold mb-2">Video not found</p>
          <Link href="/" className="text-purple-400 text-sm hover:underline">← Back to home</Link>
        </div>
      </main>
    )
  }

  // Series episodes
  let episodes: any[]   = []
  let nextEpisode: any  = null

  if (video.series_name) {
    const { data: seriesEpisodes } = await supabase
      .from('videos')
      .select('*')
      .eq('series_name', video.series_name)
      .order('episode_number', { ascending: true })

    episodes = seriesEpisodes || []
    const currentIndex = episodes.findIndex(ep => ep.id === video.id)
    if (currentIndex !== -1 && currentIndex < episodes.length - 1) {
      nextEpisode = episodes[currentIndex + 1]
    }
  }

  // Related videos — same category, ordered by views
  const { data: relatedData } = await supabase
    .from('videos')
    .select('id, title, thumbnail_url, view_count, category, orientation')
    .eq('category', video.category)
    .or('visibility.eq.public,visibility.is.null')
    .neq('id', video.id)
    .order('view_count', { ascending: false })
    .limit(6)

  const relatedVideos = relatedData || []

  const categoryLabel = CAT_LABEL[video.category] || video.category
  const cleanTitle    = (video.title || '').split('|')[0].trim()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: cleanTitle,
    description: video.description || `Watch ${cleanTitle} on JR Films India.`,
    thumbnailUrl: video.thumbnail_url || '',
    uploadDate: video.created_at || new Date().toISOString(),
    contentUrl: `https://www.youtube.com/watch?v=${video.youtube_id}`,
    embedUrl: `https://www.youtube.com/embed/${video.youtube_id}`,
    publisher: {
      '@type': 'Organization',
      name: 'JR Films India',
      url: 'https://www.jrfilmsindia.com',
    },
  }

  return (
    <main className="min-h-screen bg-[#0a0a0f] relative overflow-hidden pb-mobile-nav">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Ambient background — blurred thumbnail */}
      {video.thumbnail_url && (
        <div className="fixed inset-0 z-0 pointer-events-none select-none">
          <Image
            src={video.thumbnail_url}
            alt=""
            fill
            className="object-cover opacity-[0.05] blur-3xl scale-110"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f]/80 via-[#0a0a0f]/90 to-[#0a0a0f]" />
        </div>
      )}

      <div className="relative z-10">
        <ViewTracker
          videoId={String(video.id)}
          title={video.title}
          thumbnail={video.thumbnail_url || ''}
          category={video.category || ''}
          orientation={video.orientation || 'landscape'}
        />

        <Navbar />

        <div className="pt-16 md:pt-20 px-3 md:px-8 lg:px-12 pb-20">
          <div className="max-w-7xl mx-auto">
            <div className="flex gap-8">

              {/* ── MAIN COLUMN ── */}
              <div className="flex-1 min-w-0">

                {/* Click-to-play player */}
                <WatchPlayer
                  youtubeId={video.youtube_id}
                  title={video.title}
                  thumbnail={video.thumbnail_url || ''}
                  orientation={video.orientation}
                />

                {/* Auto-play next episode banner */}
                {nextEpisode && (
                  <AutoPlayNext
                    nextEpisodeId={String(nextEpisode.id)}
                    nextEpisodeTitle={nextEpisode.title}
                  />
                )}

                {/* ── VIDEO META ── */}
                <div className="mt-5 md:mt-6">
                  {/* Category + series badge */}
                  <div className="flex items-center gap-2 mb-3 flex-wrap">
                    <span className="inline-block bg-violet-500/15 text-violet-400 text-[11px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md border border-violet-500/20">
                      {categoryLabel}
                    </span>
                    {video.series_name && (
                      <span className="text-gray-500 text-xs">
                        {video.series_name} · EP {video.episode_number}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h1 className="text-white text-xl md:text-3xl font-bold leading-snug mb-2">
                    {cleanTitle}
                  </h1>

                  {/* Views */}
                  <div className="flex items-center gap-1.5 text-gray-500 text-sm mb-4">
                    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                      <path d="M10 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" />
                      <path fillRule="evenodd" d="M.664 10.59a1.651 1.651 0 010-1.186A10.004 10.004 0 0110 3c4.257 0 7.893 2.66 9.336 6.41.147.381.146.804 0 1.186A10.004 10.004 0 0110 17c-4.257 0-7.893-2.66-9.336-6.41z" clipRule="evenodd" />
                    </svg>
                    <span>{formatViews(video.view_count || 0)} views</span>
                  </div>

                  {/* Description */}
                  {video.description && (
                    <p className="text-gray-400 text-sm leading-relaxed mb-5 max-w-2xl">
                      {video.description}
                    </p>
                  )}

                  {/* Action buttons */}
                  <div className="flex gap-2 md:gap-3 overflow-x-auto scrollbar-hide pb-1">
                    {nextEpisode ? (
                      <Link
                        href={`/watch/${nextEpisode.id}`}
                        className="flex-shrink-0 inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white font-bold px-4 md:px-5 py-2.5 rounded-full transition text-sm"
                      >
                        <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                          <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                        </svg>
                        Next Episode
                      </Link>
                    ) : (
                      <span className="flex-shrink-0 inline-flex items-center gap-2 bg-white/5 text-gray-500 px-4 md:px-5 py-2.5 rounded-full text-sm border border-white/10">
                        <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                          <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                        </svg>
                        Now Playing
                      </span>
                    )}
                    <LikeButton videoId={String(video.id)} />
                    <WatchlistButton videoId={String(video.id)} />
                    <ShareButton
                      title={video.title}
                      url={`https://jrfilmsindia.com/watch/${video.id}`}
                    />
                  </div>
                </div>

                {/* ── EPISODES LIST ── */}
                {episodes.length > 0 && (
                  <div className="mt-10">
                    <h2 className="text-white text-base font-bold mb-4 text-label tracking-widest uppercase text-gray-400">
                      {video.series_name}
                    </h2>
                    <div className="space-y-2.5">
                      {episodes.map((ep) => (
                        <Link
                          key={ep.id}
                          href={`/watch/${ep.id}`}
                          className={`flex gap-4 p-3 rounded-xl transition-all duration-150 ${
                            ep.id === video.id
                              ? 'bg-violet-600/10 ring-1 ring-violet-500/40'
                              : 'bg-white/[0.03] hover:bg-white/[0.06]'
                          }`}
                        >
                          <div className="relative w-24 h-14 md:w-32 md:h-20 flex-shrink-0 rounded-lg overflow-hidden bg-gray-800">
                            <VideoThumbnail
                              src={ep.thumbnail_url}
                              alt={ep.title}
                              fill
                              sizes="128px"
                              category="series"
                            />
                            <span className="absolute top-1 left-1 bg-violet-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                              EP {ep.episode_number}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0 py-1">
                            <p className="text-white text-sm font-medium line-clamp-2 leading-snug">
                              {ep.title.split('|')[0].trim()}
                            </p>
                            {ep.id === video.id && (
                              <p className="text-violet-400 text-xs mt-1.5 font-semibold">▶ Now Playing</p>
                            )}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* ── PROJECT ENQUIRY CTA ── */}
                <div className="mt-12 md:mt-16 rounded-2xl overflow-hidden relative border border-white/5">
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-950/60 via-[#0a0a0f] to-[#0a0a0f]" />
                  <div className="relative z-10 px-6 md:px-8 py-8 md:py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div>
                      <p className="text-purple-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">
                        Work With JR Films
                      </p>
                      <h3 className="text-white text-lg md:text-xl font-bold mb-1.5">
                        Have a similar project in mind?
                      </h3>
                      <p className="text-gray-500 text-sm max-w-md leading-relaxed">
                        We produce {categoryLabel === 'Music Video' ? 'music videos' : categoryLabel === 'Film' ? 'brand films and corporate videos' : 'content'} for brands and businesses across India.
                        Tell us about your vision.
                      </p>
                    </div>
                    <div className="flex-shrink-0">
                      <Link
                        href="/start-a-project"
                        className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white font-bold px-6 py-3 rounded-xl transition-all duration-200 text-sm shadow-lg shadow-violet-900/30 whitespace-nowrap"
                      >
                        Start a Project
                        <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5">
                          <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/>
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Mobile related videos */}
                {relatedVideos.length > 0 && (
                  <div className="lg:hidden mt-10">
                    <h2 className="text-zinc-400 text-[11px] font-bold uppercase tracking-widest mb-4">
                      More {categoryLabel}s
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {relatedVideos.map((rv) => (
                        <ContentCard
                          key={rv.id}
                          video={rv}
                          variant={rv.orientation === 'vertical' ? 'short' : 'landscape'}
                          simple
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* ── RELATED SIDEBAR — desktop ── */}
              <div className="hidden lg:block w-72 xl:w-80 flex-shrink-0">
                <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-4">
                  More {categoryLabel}s
                </p>
                {relatedVideos.length === 0 ? (
                  <p className="text-zinc-600 text-sm">No related videos.</p>
                ) : (
                  <div className="space-y-3">
                    {relatedVideos.map((rv) => (
                      <Link key={rv.id} href={`/watch/${rv.id}`} className="flex gap-3 group">
                        <div className={`relative flex-shrink-0 rounded-[3px] overflow-hidden bg-zinc-900 ${
                          rv.orientation === 'vertical' ? 'w-[48px] h-[86px]' : 'w-32 h-[72px]'
                        }`}>
                          <VideoThumbnail
                            src={rv.thumbnail_url}
                            alt={rv.title}
                            fill
                            sizes="128px"
                            category={rv.category}
                            className="object-cover group-hover:scale-105 transition-transform duration-200"
                          />
                        </div>
                        <div className="flex-1 min-w-0 py-0.5">
                          <p className="text-white text-xs font-medium line-clamp-2 group-hover:text-violet-300 transition-colors leading-snug">
                            {rv.title.split('|')[0].trim()}
                          </p>
                          <p className="text-zinc-600 text-[11px] mt-1">
                            {formatViews(rv.view_count || 0)} views
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}

                {/* Sidebar CTA */}
                <div className="mt-8 pt-6 border-t border-white/[0.06]">
                  <p className="text-zinc-500 text-xs leading-relaxed mb-3">
                    Need a video like this for your brand?
                  </p>
                  <Link
                    href="/start-a-project"
                    className="block w-full text-center bg-violet-600 hover:bg-violet-500 text-white font-semibold px-4 py-2.5 rounded-lg transition-colors text-sm"
                  >
                    Start a Project
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
