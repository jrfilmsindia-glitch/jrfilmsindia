import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ContentCard from '@/components/streaming/ContentCard'
import { createClient } from '@supabase/supabase-js'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Music Videos' }

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL as string,
  process.env.SUPABASE_SECRET_KEY as string
)
export const revalidate = 60

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.jrfilmsindia.com' },
    { '@type': 'ListItem', position: 2, name: 'Music Videos', item: 'https://www.jrfilmsindia.com/music' },
  ],
}

export default async function MusicPage() {
  const { data: videos } = await supabase
    .from('videos')
    .select('*')
    .eq('category', 'songs')
    .or('visibility.eq.public,visibility.is.null')
    .order('created_at', { ascending: false })

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    <main className="min-h-screen bg-[#0a0a0f] pb-mobile-nav">
      <Navbar />
      <div className="pt-20 px-4 md:px-10 pb-12">
        <div className="mb-8 pt-4">
          <p className="text-label text-[#c9a84c] mb-2">Original Productions</p>
          <h1 className="text-white text-3xl md:text-5xl font-bold">Music Videos</h1>
          <p className="text-zinc-500 text-sm mt-2">{videos?.length || 0} video{videos?.length !== 1 ? 's' : ''}</p>
        </div>

        {!videos || videos.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <p className="text-zinc-500 text-lg font-medium">No music videos yet</p>
            <p className="text-zinc-600 text-sm mt-1">Check back soon</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
            {videos.map(video => (
              <ContentCard key={video.id} video={video} variant="landscape" simple />
            ))}
          </div>
        )}
      </div>
      <Footer />
    </main>
    </>
  )
}
