'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

const CATEGORIES = ['shorts', 'reels', 'series', 'films', 'songs', 'behind the scenes']

type Source = 'youtube' | 'instagram' | 'facebook'

export default function AdminPage() {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<'admin' | 'editor' | null>(null)
  const [error, setError] = useState('')

  // source tab
  const [source, setSource] = useState<Source>('youtube')

  // shared fields
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('shorts')
  const [seriesName, setSeriesName] = useState('')
  const [episodeNumber, setEpisodeNumber] = useState('')
  const [orientation, setOrientation] = useState('landscape')
  const [thumbnail, setThumbnail] = useState('')
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(false)
  const [message, setMessage] = useState('')

  // YouTube
  const [youtubeUrl, setYoutubeUrl] = useState('')

  // Instagram / Facebook
  const [socialUrl, setSocialUrl] = useState('')
  const [socialAuthor, setSocialAuthor] = useState('')

  useEffect(() => {
    const savedRole = sessionStorage.getItem('jrfilms_role')
    if (savedRole === 'admin' || savedRole === 'editor') setRole(savedRole as 'admin' | 'editor')
  }, [])

  function resetForm() {
    setTitle(''); setDescription(''); setYoutubeUrl(''); setSocialUrl('')
    setThumbnail(''); setCategory('shorts'); setSeriesName('')
    setEpisodeNumber(''); setOrientation('landscape'); setSocialAuthor('')
    setMessage('')
  }

  async function tryLogin() {
    setError('')
    const res = await fetch('/api/admin-login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    })
    const data = await res.json()
    if (data.ok) {
      sessionStorage.setItem('jrfilms_role', data.role)
      router.push('/admin/dashboard')
    } else {
      setPassword('')
      setError('Invalid password')
    }
  }

  function logout() {
    setRole(null)
    sessionStorage.removeItem('jrfilms_role')
  }

  // ── YouTube helpers ──────────────────────────────────────────
  function extractYoutubeId(url: string) {
    const regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/
    const match = url.match(regExp)
    if (match && match[7].length === 11) return match[7]
    const shortsMatch = url.match(/shorts\/([^#&?]*)/)
    if (shortsMatch) return shortsMatch[1]
    return null
  }

  async function fetchYoutubeDetails() {
    const youtubeId = extractYoutubeId(youtubeUrl)
    if (!youtubeId) { setMessage('Invalid YouTube URL'); return }
    setFetching(true)
    setMessage('')
    try {
      const res = await fetch(`/api/youtube-details?id=${youtubeId}`)
      const data = await res.json()
      if (data.title) {
        setTitle(data.title)
        setDescription(data.description)
        setThumbnail(data.thumbnail)
      } else {
        setMessage(data.error || 'Could not fetch YouTube details')
      }
    } catch { setMessage('Network error') }
    setFetching(false)
  }

  async function handleYoutubeSubmit() {
    setLoading(true); setMessage('')
    const youtubeId = extractYoutubeId(youtubeUrl)
    if (!youtubeId) { setMessage('Invalid YouTube URL.'); setLoading(false); return }
    const response = await fetch('/api/add-video', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title, description, youtube_id: youtubeId, category, thumbnail_url: thumbnail || null,
        series_name: category === 'series' ? seriesName : null,
        episode_number: category === 'series' ? episodeNumber : null,
        orientation: category === 'shorts' || category === 'reels' ? 'vertical' : orientation,
      }),
    })
    const data = await response.json()
    if (data.error) { setMessage('Error: ' + JSON.stringify(data.error)) }
    else { setMessage('Video added!'); resetForm() }
    setLoading(false)
  }

  // ── Instagram / Facebook helpers ──────────────────────────────
  async function fetchSocialDetails() {
    if (!socialUrl) { setMessage('Paste a URL first'); return }
    setFetching(true); setMessage('')
    try {
      const res = await fetch(`/api/social-details?url=${encodeURIComponent(socialUrl)}`)
      const data = await res.json()
      if (data.error) { setMessage(data.error) }
      else {
        setTitle(data.title || '')
        setThumbnail(data.thumbnail || '')
        setSocialAuthor(data.author || '')
        setMessage('')
      }
    } catch { setMessage('Network error') }
    setFetching(false)
  }

  async function handleSocialSubmit() {
    setLoading(true); setMessage('')
    const response = await fetch('/api/add-social-video', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title, description, source_url: socialUrl,
        platform: source,
        category, thumbnail_url: thumbnail || null,
        series_name: category === 'series' ? seriesName : null,
        episode_number: category === 'series' ? episodeNumber : null,
        orientation: source === 'instagram' ? 'vertical' : orientation,
      }),
    })
    const data = await response.json()
    if (data.error) { setMessage('Error: ' + JSON.stringify(data.error)) }
    else { setMessage('Video added!'); resetForm() }
    setLoading(false)
  }

  // ── Login screen ───────────────────────────────────────────────
  if (!role) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center">
        <div className="bg-gray-900 p-8 rounded-xl w-full max-w-sm">
          <h1 className="text-white text-2xl font-bold mb-2 text-center">JR Films</h1>
          <p className="text-gray-400 text-sm text-center mb-6">Admin Access</p>
          <input
            type="password"
            className="w-full bg-gray-800 text-white p-3 rounded-lg placeholder-gray-500 mb-4"
            placeholder="Enter password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && tryLogin()}
          />
          <button onClick={tryLogin} className="w-full bg-purple-500 text-black font-bold p-3 rounded-lg hover:bg-purple-400 transition">
            Login
          </button>
          {error && <p className="text-red-400 text-sm text-center mt-2">{error}</p>}
        </div>
      </main>
    )
  }

  const isSocial = source === 'instagram' || source === 'facebook'

  return (
    <main className="min-h-screen bg-black p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-white text-2xl font-bold">Admin — Add Video</h1>
          <p className="text-gray-400 text-sm">Import from YouTube, Instagram or Facebook</p>
          <span className="inline-block mt-2 text-xs font-semibold px-2 py-1 rounded bg-gray-800 text-purple-500 capitalize">{role} access</span>
        </div>
        <div className="flex gap-4 items-center">
          <a href="/admin/dashboard" className="text-purple-500 text-sm hover:underline">Dashboard</a>
          <a href="/admin/manage" className="text-purple-500 text-sm hover:underline">Manage Videos</a>
          <button onClick={logout} className="text-gray-400 text-sm hover:text-white">Logout</button>
        </div>
      </div>

      <div className="max-w-lg space-y-5">

        {/* Source tabs */}
        <div className="flex gap-1 p-1 bg-gray-900 rounded-xl">
          {([
            { id: 'youtube',   icon: '▶', label: 'YouTube' },
            { id: 'instagram', icon: '◎', label: 'Instagram' },
            { id: 'facebook',  icon: '◈', label: 'Facebook' },
          ] as { id: Source; icon: string; label: string }[]).map(tab => (
            <button
              key={tab.id}
              onClick={() => { setSource(tab.id); resetForm() }}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition ${
                source === tab.id ? 'bg-purple-500 text-black' : 'text-gray-400 hover:text-white'
              }`}
            >
              <span>{tab.icon}</span> {tab.label}
            </button>
          ))}
        </div>

        {/* URL input + Fetch */}
        {source === 'youtube' ? (
          <div className="flex gap-2">
            <input
              className="flex-1 bg-gray-800 text-white p-3 rounded-lg placeholder-gray-500"
              placeholder="Paste YouTube URL"
              value={youtubeUrl}
              onChange={e => setYoutubeUrl(e.target.value)}
              onBlur={() => youtubeUrl && !title && fetchYoutubeDetails()}
            />
            <button
              onClick={fetchYoutubeDetails}
              disabled={fetching}
              className="bg-gray-700 text-white px-4 py-3 rounded-lg hover:bg-gray-600 transition min-w-[72px]"
            >
              {fetching ? '...' : 'Fetch'}
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex gap-2">
              <input
                className="flex-1 bg-gray-800 text-white p-3 rounded-lg placeholder-gray-500"
                placeholder={source === 'instagram'
                  ? 'Paste Instagram Reel / Post URL'
                  : 'Paste Facebook Reel / Video URL'}
                value={socialUrl}
                onChange={e => setSocialUrl(e.target.value)}
                onBlur={() => socialUrl && !title && fetchSocialDetails()}
              />
              <button
                onClick={fetchSocialDetails}
                disabled={fetching}
                className="bg-gray-700 text-white px-4 py-3 rounded-lg hover:bg-gray-600 transition min-w-[72px]"
              >
                {fetching ? '...' : 'Fetch'}
              </button>
            </div>
            {source === 'instagram' && (
              <p className="text-xs text-gray-500">
                Works for <strong className="text-gray-400">public</strong> posts. For private/expired reels, fill the title + thumbnail manually.
                {!process.env.NEXT_PUBLIC_HAS_META_TOKEN && (
                  <> Add <code className="text-purple-400">META_ACCESS_TOKEN</code> in Vercel env vars for more reliable fetching.</>
                )}
              </p>
            )}
          </div>
        )}

        {/* Thumbnail preview */}
        {thumbnail && (
          <div className="relative">
            <img src={thumbnail} alt="thumbnail" className="w-full rounded-xl object-cover max-h-64" />
            {socialAuthor && (
              <span className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded-full">
                @{socialAuthor}
              </span>
            )}
          </div>
        )}

        {/* Manual thumbnail URL fallback */}
        {isSocial && !thumbnail && (
          <input
            className="w-full bg-gray-800 text-white p-3 rounded-lg placeholder-gray-500"
            placeholder="Thumbnail URL (paste manually if auto-fetch failed)"
            value={thumbnail}
            onChange={e => setThumbnail(e.target.value)}
          />
        )}

        {/* Title */}
        <input
          className="w-full bg-gray-800 text-white p-3 rounded-lg placeholder-gray-500"
          placeholder="Video title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />

        {/* Description */}
        <textarea
          className="w-full bg-gray-800 text-white p-3 rounded-lg placeholder-gray-500"
          placeholder="Description (optional)"
          rows={3}
          value={description}
          onChange={e => setDescription(e.target.value)}
        />

        {/* Category */}
        <select
          className="w-full bg-gray-800 text-white p-3 rounded-lg"
          value={category}
          onChange={e => setCategory(e.target.value)}
        >
          {CATEGORIES.map(c => (
            <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
          ))}
        </select>

        {/* Series fields */}
        {category === 'series' && (
          <div className="bg-gray-900 border border-purple-500/30 rounded-lg p-4 space-y-3">
            <p className="text-purple-500 text-xs font-semibold uppercase">Series Info</p>
            <input
              className="w-full bg-gray-800 text-white p-3 rounded-lg placeholder-gray-500"
              placeholder="Series name (e.g. School Ghost)"
              value={seriesName}
              onChange={e => setSeriesName(e.target.value)}
            />
            <input
              type="number"
              className="w-full bg-gray-800 text-white p-3 rounded-lg placeholder-gray-500"
              placeholder="Episode number (e.g. 1)"
              value={episodeNumber}
              onChange={e => setEpisodeNumber(e.target.value)}
            />
          </div>
        )}

        {/* Orientation — only for YouTube landscape/series/films; Instagram defaults vertical */}
        {source === 'youtube' && category !== 'shorts' && category !== 'reels' && (
          <div>
            <p className="text-gray-400 text-xs mb-2">Video Orientation</p>
            <div className="flex gap-2">
              <button type="button" onClick={() => setOrientation('landscape')}
                className={`flex-1 p-2 rounded-lg text-sm font-medium transition ${orientation === 'landscape' ? 'bg-purple-500 text-black' : 'bg-gray-800 text-gray-300'}`}>
                ▭ Landscape (16:9)
              </button>
              <button type="button" onClick={() => setOrientation('vertical')}
                className={`flex-1 p-2 rounded-lg text-sm font-medium transition ${orientation === 'vertical' ? 'bg-purple-500 text-black' : 'bg-gray-800 text-gray-300'}`}>
                ▯ Vertical (9:16)
              </button>
            </div>
          </div>
        )}
        {source === 'facebook' && (
          <div>
            <p className="text-gray-400 text-xs mb-2">Video Orientation</p>
            <div className="flex gap-2">
              <button type="button" onClick={() => setOrientation('landscape')}
                className={`flex-1 p-2 rounded-lg text-sm font-medium transition ${orientation === 'landscape' ? 'bg-purple-500 text-black' : 'bg-gray-800 text-gray-300'}`}>
                ▭ Landscape (16:9)
              </button>
              <button type="button" onClick={() => setOrientation('vertical')}
                className={`flex-1 p-2 rounded-lg text-sm font-medium transition ${orientation === 'vertical' ? 'bg-purple-500 text-black' : 'bg-gray-800 text-gray-300'}`}>
                ▯ Vertical (9:16)
              </button>
            </div>
          </div>
        )}

        {/* Submit */}
        <button
          onClick={isSocial ? handleSocialSubmit : handleYoutubeSubmit}
          disabled={loading || (!isSocial && !youtubeUrl) || (isSocial && !socialUrl) || !title}
          className="w-full bg-purple-500 text-black font-bold p-3 rounded-lg hover:bg-purple-400 transition disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {loading ? 'Saving...' : `Add ${source === 'youtube' ? 'YouTube' : source === 'instagram' ? 'Instagram' : 'Facebook'} Video`}
        </button>

        {message && (
          <p className={`text-sm font-medium ${message.includes('Error') || message.includes('error') ? 'text-red-400' : 'text-green-400'}`}>
            {message}
          </p>
        )}

        {/* Info box for social */}
        {isSocial && (
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-4 text-xs text-gray-500 space-y-1.5">
            <p className="text-gray-300 font-semibold text-sm">How social import works</p>
            <p>1. Paste the public reel/video URL and click <strong className="text-gray-300">Fetch</strong> — title &amp; thumbnail auto-fill from Meta oEmbed.</p>
            <p>2. If the reel is private or expired, fill title &amp; thumbnail URL manually.</p>
            <p>3. The video plays via its original {source === 'instagram' ? 'Instagram' : 'Facebook'} URL — no re-hosting needed.</p>
            <p>4. To enable reliable thumbnail fetching, add <code className="text-purple-400">META_ACCESS_TOKEN</code> in your Vercel project environment variables.</p>
          </div>
        )}

      </div>
    </main>
  )
}
