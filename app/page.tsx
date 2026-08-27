import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import VideoThumbnail from '@/components/VideoThumbnail'
import Footer from '@/components/Footer'
import SocialStats from '@/components/SocialStats'
import FadeInSection from '@/components/FadeInSection'
import RecentlyWatched from '@/components/RecentlyWatched'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL as string, process.env.SUPABASE_SECRET_KEY as string)

export const revalidate = 0

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000
function isNew(createdAt: string) {
  return Date.now() - new Date(createdAt).getTime() < SEVEN_DAYS_MS
}

function LandscapeRow({ title, videos, seeAllHref, accent }: { title: string; videos: any[]; seeAllHref?: string; accent: 'purple' | 'pink' }) {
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
  const ringColor = accent === 'purple' ? 'group-hover:ring-purple-500/60' : 'group-hover:ring-pink-500/60'
  const gradientColor = accent === 'purple' ? 'from-purple-900/90' : 'from-pink-900/90'
  const textColor = accent === 'purple' ? 'text-purple-300' : 'text-pink-300'
  const textAccent = accent === 'purple' ? 'text-purple-400' : 'text-pink-400'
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
          const firstEp = s.episodes[0]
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

// Services teaser strip (static — fast, no extra DB call)
const SERVICE_PILLS = ['Brand Films', 'Corporate Videos', 'Reels & Short-Form', 'Music Videos', 'Social Media Content', 'End-to-End Production']

export default async function Home() {
  const { data: videos } = await supabase
    .from('videos')
    .select('*')
    .eq('visibility', 'public')
    .order('created_at', { ascending: false })

  const featured = videos?.find(v => v.featured) || videos?.find(v => v.category === 'films') || videos?.[0]

  const films = videos?.filter(v => v.category === 'films') || []
  const shorts = videos?.filter(v => v.category === 'shorts') || []
  const songs = videos?.filter(v => v.category === 'songs') || []

  const seriesEpisodes = videos?.filter(v => v.category === 'series') || []
  const seriesGroups: Record<string, any[]> = {}
  seriesEpisodes.forEach(ep => {
    const key = ep.series_name || 'Untitled'
    if (!seriesGroups[key]) seriesGroups[key] = []
    seriesGroups[key].push(ep)
  })

  const cinemaSeries: { name: string; episodes: any[] }[] = []
  const reelsSeries: { name: string; episodes: any[] }[] = []
  Object.entries(seriesGroups).forEach(([name, episodes]) => {
    const sorted = episodes.sort((a, b) => (a.episode_number || 0) - (b.episode_number || 0))
    if (sorted[0]?.orientation === 'vertical') reelsSeries.push({ name, episodes: sorted })
    else cinemaSeries.push({ name, episodes: sorted })
  })

  return (
    <main className="min-h-screen bg-[#0a0710]">
      <Navbar />

      {/* ── BUSINESS HERO ── */}
      <div className="relative min-h-[90vh] md:min-h-[95vh] flex items-end pb-14 md:pb-24">
        {/* Background: featured video thumbnail */}
        {featured?.thumbnail_url && (
          <Image
            src={featured.thumbnail_url}
            alt="JR Films India"
            fill
            className="object-cover object-top md:object-center"
            priority
            sizes="100vw"
          />
        )}
        {/* Cinematic overlays */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-950/50 via-[#0a0710]/70 to-[#0a0710]/90" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0710] via-[#0a0710]/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0710]/80 via-transparent to-transparent" />

        {/* Content */}
        <div className="relative z-10 px-6 md:px-12 max-w-3xl w-full pb-2">
          {/* Company badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full px-4 py-1.5 mb-5 md:mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
            <span className="text-white/80 text-xs font-semibold tracking-wide">Film & Content Production House</span>
          </div>

          {/* Headline */}
          <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-none mb-4 md:mb-5">
            JR Films
            <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">India</span>
          </h1>

          {/* Tagline */}
          <p className="text-gray-300 text-base md:text-xl font-light mb-6 md:mb-8 max-w-xl leading-relaxed">
            Stories that connect. Content that makes an impact.
          </p>

          {/* Primary CTAs */}
          <div className="flex flex-wrap gap-3 mb-8 md:mb-10">
            <Link
              href="/start-a-project"
              className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white font-bold px-6 md:px-8 py-3 md:py-3.5 rounded-xl transition-all duration-150 text-sm md:text-base shadow-xl shadow-purple-900/50"
            >
              Start a Project
              <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
                <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/>
              </svg>
            </Link>
            <Link
              href="/our-work"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 md:px-8 py-3 md:py-3.5 rounded-xl transition-all duration-150 text-sm md:text-base backdrop-blur-sm border border-white/15"
            >
              View Our Work
            </Link>
          </div>

          {/* Services pills */}
          <div className="flex flex-wrap gap-2">
            {SERVICE_PILLS.map(s => (
              <span key={s} className="text-xs text-gray-400 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── SOCIAL STATS ── */}
      <FadeInSection><SocialStats /></FadeInSection>

      {/* ── RECENTLY WATCHED ── */}
      <RecentlyWatched />

      {/* ── CONTENT ROWS (existing platform) ── */}
      <div className="pt-8 pb-2">
        <FadeInSection delay={0}>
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

      <div className="pt-2 pb-12">
        <FadeInSection delay={0}>
          <div className="px-6 md:px-12 mb-1">
            <span className="text-pink-400 text-[11px] font-semibold uppercase tracking-[0.15em]">Reels</span>
            <span className="text-gray-500 text-xs ml-2">Quick vertical stories</span>
          </div>
        </FadeInSection>
        <FadeInSection delay={60}><SeriesPosterRow seriesList={reelsSeries} accent="pink" /></FadeInSection>
        <FadeInSection delay={120}><VerticalRow title="Shorts" videos={shorts} seeAllHref="/shorts" /></FadeInSection>
      </div>

      {/* ── WORK WITH US CTA STRIP ── */}
      <FadeInSection>
        <section className="mx-6 md:mx-12 mb-16 rounded-2xl overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/80 via-purple-800/60 to-pink-900/60" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,rgba(124,58,237,0.3),transparent)]" />
          <div className="relative z-10 px-8 md:px-12 py-10 md:py-14 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-purple-300 text-xs font-bold tracking-[0.2em] uppercase mb-2">Work With Us</p>
              <h2 className="text-white text-2xl md:text-3xl font-extrabold mb-2">Have a project in mind?</h2>
              <p className="text-gray-300 text-sm max-w-lg">
                We produce films, branded content, corporate videos, music videos and social media content. Tell us about your vision.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
              <Link href="/start-a-project" className="bg-white text-purple-900 font-bold px-6 py-3 rounded-xl hover:bg-purple-50 transition text-sm whitespace-nowrap shadow-lg">
                Start a Project
              </Link>
              <Link href="/services" className="bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-xl transition text-sm whitespace-nowrap border border-white/20">
                Our Services
              </Link>
            </div>
          </div>
        </section>
      </FadeInSection>

      <Footer />
    </main>
  )
}
