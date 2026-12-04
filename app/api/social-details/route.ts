import { NextResponse } from 'next/server'

function detectPlatform(url: string): 'instagram' | 'facebook' | null {
  if (/instagram\.com\/(p|reel|tv)\//.test(url)) return 'instagram'
  if (/facebook\.com\/(watch|video|reel|share\/v|share\/r|[\w.]+\/videos)/.test(url)) return 'facebook'
  if (/fb\.watch\//.test(url)) return 'facebook'
  return null
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const url = searchParams.get('url')

  if (!url) return NextResponse.json({ error: 'Missing url' }, { status: 400 })

  const platform = detectPlatform(url)
  if (!platform) return NextResponse.json({ error: 'Unsupported URL. Paste an Instagram or Facebook reel/video link.' }, { status: 400 })

  try {
    if (platform === 'instagram') {
      // Instagram oEmbed — requires a Meta app access token for private content
      // For public posts this works without a token; we try with token first if available
      const token = process.env.META_ACCESS_TOKEN
      const oembed = `https://graph.facebook.com/v19.0/instagram_oembed?url=${encodeURIComponent(url)}&fields=title,thumbnail_url,author_name${token ? `&access_token=${token}` : ''}`
      const res = await fetch(oembed)
      const data = await res.json()
      if (data.error) {
        return NextResponse.json({ error: `Instagram: ${data.error.message ?? 'Could not fetch. Make sure the post is public.'}` }, { status: 400 })
      }
      return NextResponse.json({
        platform: 'instagram',
        title: data.title || data.author_name || 'Instagram Reel',
        thumbnail: data.thumbnail_url || null,
        author: data.author_name || null,
      })
    }

    if (platform === 'facebook') {
      const token = process.env.META_ACCESS_TOKEN
      const oembed = `https://graph.facebook.com/v19.0/oembed_video?url=${encodeURIComponent(url)}&fields=title,thumbnail_url,author_name${token ? `&access_token=${token}` : ''}`
      const res = await fetch(oembed)
      const data = await res.json()
      if (data.error) {
        return NextResponse.json({ error: `Facebook: ${data.error.message ?? 'Could not fetch. Make sure the video is public.'}` }, { status: 400 })
      }
      return NextResponse.json({
        platform: 'facebook',
        title: data.title || data.author_name || 'Facebook Video',
        thumbnail: data.thumbnail_url || null,
        author: data.author_name || null,
      })
    }
  } catch (err) {
    return NextResponse.json({ error: 'Network error fetching social details' }, { status: 500 })
  }
}
