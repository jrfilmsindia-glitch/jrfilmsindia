import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import VideoThumbnail from '@/components/VideoThumbnail'
import Footer from '@/components/Footer'
import SocialStats from '@/components/SocialStats'
import FadeInSection from '@/components/FadeInSection'
import RecentlyWatched from '@/components/RecentlyWatched'
import CinematicHero from '@/components/home/CinematicHero'
import WeCreateStories from '@/components/home/WeCreateStories'
import SelectedWork from '@/components/home/SelectedWork'
import ProjectShowcase from '@/components/home/ProjectShowcase'
import WhatWeDo from '@/components/home/WhatWeDo'
import ProductionTimeline from '@/components/home/ProductionTimeline'
import HomepageCTA from '@/components/home/HomepageCTA'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL as string,
  process.env.SUPABASE_SECRET_KEY as string
)

export const revalidate = 0

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000
function isNew(createdAt: string) {
  return Date.now() - new Date(createdAt).getTime() < SEVEN_DAYS_MS
}

// ── Content-platform row components (unchanged) ─────────────────────────────

function LandscapeRow({ title, videos, seeAllHref, accent }: {
  title: string
  videos: any[]
  seeAllHref?: string
  accent: 'purple' | 'pink'
}) {
  if (!videos.length) return null
  const ringColor = accent === 'purple' ? 'group-hover:ring-purple-500/60' : 'group-hover:ring-pink-500/60'
  const textColor = accent === 'purple' ? 'text-purple-400' : 'text-pink-400'
  return (
    <div className="px-6 md:px-12 py-3">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-white text-base font-semibold tracking-tight">{title}</h2>
        {seeAllHref && (
          <Link href={seeAllHref} className={`${textColor} text-xs font-medium hover:underline flex items-center gap-1`}>
            See all <svg viewBox="0 0 16 16" fill="currentColor" className="w-3 h-3"><path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/></svg>
          </Link>
        )}
      </div>
      <div className="flex gap-2.5 md:gap-3 overflow-x-auto scrollbar-hide pb-2">
        {videos.map(video => (
          <Link key={video.id} href={`/watch/${video.id}`} className={`group flex-shrink-0 ${video.orientation === 'vertical' ? 'w-[90px] md:w-[120px]' : 'w-[160px] md:w-[220px]'}`}>
            <div className={`relative ${video.orientation === 'vertical' ? 'aspect-[9/16]' : 'aspect-video'} bg-[#1a1020] rounded-xl overflow-hidden ring-1 ring-white/5 group-hover:ring-2 ${ringColor} transition-all duration-200 group-hover:scale-[1.02] group-hover:shadow-xl group-hover:shadow-black/60`}>
              <VideoThumbnail src={video.thumbnail_url} alt={video.title} fill sizes="220px" category={video.category} />
              {video.created_at && isNew(video.created_at) && (
                <div className="absolute top-1.5 left-1.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-md tracking-wide uppercase">New</div>
              )}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-200 flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 scale-75 group-hover:scale-100 shadow-lg">
                  <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-black ml-0.5"><path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"/></svg>
                </div>
              </div>
              {video.view_count > 0 && (
                <div className="absolute top-1.5 right-1.5 bg-black/70 backdrop-blur-sm text-white text-[9px] font-medium px-1.5 py-0.5 rounded-md">
                  {video.view_count >= 1000 ? `${(video.view_count / 1000).toFixed(1)}k` : video.view_count} views
                </div>
              )}
            </div>
            <p className="text-gray-300 text-xs mt-2 truncate font-medium group-hover:text-white transition-colors">{video.title}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

function VerticalRow({ title, videos, seeAllHref }: { title: string; videos: any[]; seeAllHref?: string }) {
  if (!videos.length) return null
  return (
    <div className="px-6 md:px-12 py-3">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-white text-base font-semibold tracking-tight">{title}</h2>
        {seeAllHref && (
          <Link href={seeAllHref} className="text-pink-400 text-xs font-medium hover:underline flex items-center gap-1">
            See all <svg viewBox="0 0 16 16" fill="currentColor" className="w-3 h-3"><path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/></svg>
          </Link>
        )}
      </div>
      <div className="flex gap-2 md:gap-2.5 overflow-x-auto scrollbar-hide pb-2">
        {videos.map(video => (
          <Link key={video.id} href={`/watch/${video.id}`} className="group flex-shrink-0 w-[105px] md:w-[140px]">
            <div className="relative aspect-[9/16] bg-[#1f1318] rounded-xl overflow-hidden ring-1 ring-white/5 group-hover:ring-2 group-hover:ring-pink-500/60 transition-all duration-200 group-hover:scale-[1.02] group-hover:shadow-xl group-hover:shadow-black/60">
              <VideoThumbnail src={video.thumbnail_url} alt={video.title} fill sizes="140px" category={video.category} />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-200 flex items-center justify-center">
                <div className="w-9 h-9 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 scale-75 group-hover:scale-100">
                  <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-black ml-0.5"><path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"/></svg>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

function SeriesPosterRow({ seriesList, accent }: { seriesList: { name: string; episodes: any[] }[]; accent: 'purple' | 'pink' }) {
  if (!seriesList.length) return null
  const ringColor     = accent === 'purple' ? 'group-hover:ring-purple-500/60' : 'group-hover:ring-pink-500/60'
  const gradientColor = accent === 'purple' ? 'from-purple-900/90' : 'from-pink-900/90'
  const textColor     = accent === 'purple' ? 'text-purple-300' : 'text-pink-300'
  const textAccent    = accent === 'purple' ? 'text-purple-400' : 'text-pink-400'
  return (
    <div className="px-6 md:px-12 py-3">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-white text-base font-semibold tracking-tight">Series</h2>
        <Link href="/series" className={`${textAccent} text-xs font-medium hover:underline flex items-center gap-1`}>
          See all <svg viewBox="0 0 16 16" fill="currentColor" className="w-3 h-3"><path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/></svg>
        </Link>
      </div>
      <div className="flex gap-2.5 md:gap-3 overflow-x-auto scrollbar-hide pb-2">
        {seriesList.map(s => {
          const firstEp  = s.episodes[0]
          const vertical = accent === 'pink'
          return (
            <Link key={s.name} href={`/watch/${firstEp.id}`} className={`group flex-shrink-0 ${vertical ? 'w-[105px] md:w-[130px]' : 'w-[160px] md:w-[200px]'}`}>
              <div className={`relative ${vertical ? 'aspect-[9/16]' : 'aspect-video'} bg-[#161118] rounded-xl overflow-hidden ring-1 ring-white/5 group-hover:ring-2 ${ringColor} transition-all duration-200 group-hover:scale-[1.02] group-hover:shadow-xl group-hover:shadow-black/60`}>
                <VideoThumbnail src={firstEp.thumbnail_url} alt={s.name} fill sizes="200px" category="series" />
                <div className={`absolute inset-0 bg-gradient-to-t ${gradientColor} via-transparent to-transparent`} />
                <div className="absolute bottom-0 left-0 right-0 p-2.5">
                  <p className="text-white text-xs font-semibold truncate leading-tight">{s.name}</p>
                  <p className={`text-[10px] mt-0.5 font-medium ${textColor}`}>{s.episodes.length} ep</p>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-9 h-9 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 scale-75 group-hover:scale-100 shadow-lg">
                    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-black ml-0.5"><path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"/></svg>
                  </div>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default async function Home() {
  const { data: videos } = await supabase
    .from('videos')
    .select('*')
    .eq('visibility', 'public')
    .order('created_at', { ascending: false })

  const allVideos = videos || []

  // Hero: prefer featured video, else first film, else first video
  const featured =
    allVideos.find(v => v.featured) ||
    allVideos.find(v => v.category === 'films') ||
    allVideos[0]

  // Selected Work: featured videos (up to 5), or most recent if none are featured
  const featuredVideos = allVideos.filter(v => v.featured)
  const selectedWork   = featuredVideos.length > 0
    ? featuredVideos.slice(0, 5)
    : allVideos.slice(0, 5)

  // Showcase: featured + some recent (up to 8 total, no dupes)
  const showcaseIds = new Set(selectedWork.map(v => v.id))
  const showcaseExtras = allVideos.filter(v => !showcaseIds.has(v.id)).slice(0, 4)
  const showcaseVideos = [...selectedWork, ...showcaseExtras].slice(0, 8)

  // Content platform rows
  const films  = allVideos.filter(v => v.category === 'films')
  const shorts = allVideos.filter(v => v.category === 'shorts')
  const songs  = allVideos.filter(v => v.category === 'songs')

  const seriesEpisodes = allVideos.filter(v => v.category === 'series')
  const seriesGroups: Record<string, any[]> = {}
  seriesEpisodes.forEach(ep => {
    const key = ep.series_name || 'Untitled'
    if (!seriesGroups[key]) seriesGroups[key] = []
    seriesGroups[key].push(ep)
  })

  const cinemaSeries: { name: string; episodes: any[] }[] = []
  const reelsSeries:  { name: string; episodes: any[] }[] = []
  Object.entries(seriesGroups).forEach(([name, episodes]) => {
    const sorted = episodes.sort((a, b) => (a.episode_number || 0) - (b.episode_number || 0))
    if (sorted[0]?.orientation === 'vertical') reelsSeries.push({ name, episodes: sorted })
    else cinemaSeries.push({ name, episodes: sorted })
  })

  return (
    <main className="min-h-screen bg-[#080610]">
      <Navbar />

      {/* 1 ── CINEMATIC HERO */}
      <CinematicHero featured={featured} />

      {/* 2 ── WE CREATE STORIES */}
      <WeCreateStories />

      {/* 3 ── SELECTED WORK */}
      <SelectedWork videos={selectedWork} />

      {/* 4 ── HORIZONTAL PROJECT SHOWCASE */}
      <ProjectShowcase videos={showcaseVideos} />

      {/* 5 ── WHAT WE DO */}
      <WhatWeDo />

      {/* 6 ── FROM CONCEPT TO SCREEN */}
      <ProductionTimeline />

      {/* 7 ── FINAL CTA */}
      <HomepageCTA />

      {/* ── DIVIDER ── */}
      <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mx-6 md:mx-12" />

      {/* 8 ── CONTENT PLATFORM (existing video library) */}
      <div className="bg-[#0a0710] pt-12 pb-2">
        <FadeInSection>
          <div className="px-6 md:px-12 mb-2">
            <p className="text-purple-400 text-[11px] font-bold uppercase tracking-[0.18em]">Watch</p>
            <p className="text-gray-600 text-xs mt-0.5">Our original films, series and shorts</p>
          </div>
        </FadeInSection>

        {/* Social stats */}
        <FadeInSection><SocialStats /></FadeInSection>

        {/* Recently Watched */}
        <RecentlyWatched />

        {/* Cinema section */}
        <div className="pt-6 pb-2">
          <FadeInSection>
            <div className="px-6 md:px-12 mb-1">
              <span className="text-purple-400 text-[11px] font-semibold uppercase tracking-[0.15em]">Cinema</span>
              <span className="text-gray-500 text-xs ml-2">Original films and story-driven series</span>
            </div>
          </FadeInSection>
          <FadeInSection delay={60}><SeriesPosterRow seriesList={cinemaSeries} accent="purple" /></FadeInSection>
          <FadeInSection delay={120}><LandscapeRow title="Films" videos={films} seeAllHref="/browse" accent="purple" /></FadeInSection>
          <FadeInSection delay={180}><LandscapeRow title="Songs" videos={songs} seeAllHref="/browse" accent="purple" /></FadeInSection>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-6 mx-6 md:mx-12" />

        {/* Reels section */}
        <div className="pt-2 pb-16">
          <FadeInSection>
            <div className="px-6 md:px-12 mb-1">
              <span className="text-pink-400 text-[11px] font-semibold uppercase tracking-[0.15em]">Reels</span>
              <span className="text-gray-500 text-xs ml-2">Quick vertical stories</span>
            </div>
          </FadeInSection>
          <FadeInSection delay={60}><SeriesPosterRow seriesList={reelsSeries} accent="pink" /></FadeInSection>
          <FadeInSection delay={120}><VerticalRow title="Shorts" videos={shorts} seeAllHref="/shorts" /></FadeInSection>
        </div>
      </div>

      <Footer />
    </main>
  )
}
