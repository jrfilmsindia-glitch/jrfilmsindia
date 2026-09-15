'use client'
import { useState, useEffect } from 'react'

const CATEGORIES = ['films', 'series', 'shorts', 'reels', 'songs', 'behind the scenes']
const VISIBILITY_OPTIONS = [
  { value: 'public',  label: 'Public',  color: 'text-green-400' },
  { value: 'private', label: 'Private', color: 'text-red-400' },
  { value: 'draft',   label: 'Draft',   color: 'text-yellow-400' },
]

function visibilityColor(v: string | null) {
  if (v === 'private') return 'text-red-400'
  if (v === 'draft')   return 'text-yellow-400'
  return 'text-green-400'
}

function visibilityLabel(v: string | null) {
  if (v === 'private') return 'Private'
  if (v === 'draft')   return 'Draft'
  return 'Public'
}

export default function ManageVideos() {
  const [videos, setVideos]               = useState<any[]>([])
  const [role, setRole]                   = useState<'admin' | 'editor' | null>(null)
  const [editingId, setEditingId]         = useState<number | null>(null)
  const [editTitle, setEditTitle]         = useState('')
  const [editDesc, setEditDesc]           = useState('')
  const [editCategory, setEditCategory]   = useState('')
  const [editSeriesName, setEditSeriesName] = useState('')
  const [editEpNum, setEditEpNum]         = useState('')
  const [editOrientation, setEditOrientation] = useState('landscape')
  const [editThumbnail, setEditThumbnail] = useState('')
  const [editVisibility, setEditVisibility] = useState<'public'|'private'|'draft'>('public')
  const [loading, setLoading]             = useState(true)
  const [authChecked, setAuthChecked]     = useState(false)
  const [saveError, setSaveError]         = useState('')
  const [search, setSearch]               = useState('')
  const [filterCat, setFilterCat]         = useState('all')

  useEffect(() => {
    const savedRole = sessionStorage.getItem('jrfilms_role')
    if (savedRole === 'admin' || savedRole === 'editor') setRole(savedRole as 'admin' | 'editor')
    setAuthChecked(true)
    loadVideos()
  }, [])

  async function loadVideos() {
    setLoading(true)
    try {
      const res = await fetch('/api/list-videos?all=1')
      const data = await res.json()
      setVideos(data.data || [])
    } catch { /* silent */ }
    setLoading(false)
  }

  function startEdit(video: any) {
    setEditingId(video.id)
    setEditTitle(video.title || '')
    setEditDesc(video.description || '')
    setEditCategory(video.category || '')
    setEditSeriesName(video.series_name || '')
    setEditEpNum(video.episode_number?.toString() || '')
    setEditOrientation(video.orientation || 'landscape')
    setEditThumbnail(video.thumbnail_url || '')
    setEditVisibility((video.visibility as any) || 'public')
    setSaveError('')
  }

  async function saveEdit(id: number) {
    setSaveError('')
    const isSeries = editCategory === 'series'
    const body: Record<string, unknown> = {
      id,
      title: editTitle,
      description: editDesc,
      category: editCategory,
      series_name: isSeries ? editSeriesName || null : null,
      episode_number: isSeries && editEpNum ? parseInt(editEpNum) : null,
      orientation: editOrientation,
      thumbnail_url: editThumbnail || null,
      visibility: editVisibility,
    }
    const res = await fetch('/api/update-video', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    const data = await res.json()
    if (data.error) {
      setSaveError(typeof data.error === 'string' ? data.error : 'Save failed')
      return
    }
    setEditingId(null)
    loadVideos()
  }

  async function setFeatured(id: number, value: boolean) {
    await fetch('/api/update-video', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, featured: value }),
    })
    loadVideos()
  }

  async function setVisibility(id: number, value: string) {
    await fetch('/api/update-video', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, visibility: value }),
    })
    loadVideos()
  }

  async function deleteVideo(id: number) {
    if (!confirm('Delete this video permanently? This cannot be undone.')) return
    await fetch('/api/update-video', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    })
    loadVideos()
  }

  if (!authChecked || loading) {
    return <main className="min-h-screen bg-[#0a0a0f] text-zinc-400 p-8 flex items-center justify-center">Loading…</main>
  }

  if (!role) {
    return (
      <main className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <p className="text-white">Please <a href="/admin" className="text-violet-400 underline">login</a> first.</p>
      </main>
    )
  }

  const filtered = videos.filter(v => {
    const matchesCat = filterCat === 'all' || v.category === filterCat
    const matchesSearch = !search || v.title?.toLowerCase().includes(search.toLowerCase()) || v.series_name?.toLowerCase().includes(search.toLowerCase())
    return matchesCat && matchesSearch
  })

  return (
    <main className="min-h-screen bg-[#0a0a0f] p-4 md:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-white text-xl font-bold">Manage Videos
            <span className="ml-2 text-zinc-500 text-base font-normal">({videos.length})</span>
          </h1>
          <span className={`inline-block mt-1 text-xs font-semibold px-2 py-0.5 rounded bg-zinc-800 capitalize ${role === 'admin' ? 'text-violet-400' : 'text-zinc-400'}`}>
            {role} access
          </span>
        </div>
        <div className="flex gap-3 text-sm">
          <a href="/admin/dashboard" className="text-zinc-400 hover:text-white transition">Dashboard</a>
          <a href="/admin" className="bg-violet-600 hover:bg-violet-500 text-white px-3 py-1.5 rounded-lg transition font-medium">+ Add Video</a>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-4">
        <input
          type="search"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search title or series…"
          className="bg-zinc-800 text-white text-sm px-3 py-1.5 rounded-lg outline-none focus:ring-1 focus:ring-violet-500 w-48 placeholder-zinc-500"
        />
        <select
          value={filterCat}
          onChange={e => setFilterCat(e.target.value)}
          className="bg-zinc-800 text-white text-sm px-3 py-1.5 rounded-lg outline-none"
        >
          <option value="all">All categories</option>
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        {(search || filterCat !== 'all') && (
          <button
            onClick={() => { setSearch(''); setFilterCat('all') }}
            className="text-zinc-500 hover:text-white text-sm px-2 transition"
          >
            Clear
          </button>
        )}
        <span className="text-zinc-600 text-sm self-center ml-auto">{filtered.length} shown</span>
      </div>

      {/* Video list */}
      <div className="space-y-2">
        {filtered.map((video) => (
          <div key={video.id} className="bg-zinc-900 border border-white/[0.06] rounded-lg p-3 flex gap-3">
            {/* Thumbnail */}
            {video.thumbnail_url ? (
              <img
                src={video.thumbnail_url}
                alt=""
                className={`object-cover rounded flex-shrink-0 bg-zinc-800 ${video.orientation === 'vertical' ? 'w-10 h-16' : 'w-24 h-14'}`}
              />
            ) : (
              <div className={`flex-shrink-0 bg-zinc-800 rounded flex items-center justify-center ${video.orientation === 'vertical' ? 'w-10 h-16' : 'w-24 h-14'}`}>
                <span className="text-zinc-600 text-xs">–</span>
              </div>
            )}

            {editingId === video.id ? (
              /* ── EDIT FORM ── */
              <div className="flex-1 space-y-2">
                <input
                  className="w-full bg-zinc-800 text-white p-2 rounded text-sm outline-none focus:ring-1 focus:ring-violet-500"
                  value={editThumbnail}
                  onChange={e => setEditThumbnail(e.target.value)}
                  placeholder="Thumbnail URL"
                />
                {editThumbnail && (
                  <img src={editThumbnail} alt="preview" className={`object-cover rounded bg-zinc-800 ${editOrientation === 'vertical' ? 'w-16 h-24' : 'w-24 h-14'}`} />
                )}
                <input
                  className="w-full bg-zinc-800 text-white p-2 rounded text-sm outline-none focus:ring-1 focus:ring-violet-500"
                  value={editTitle}
                  onChange={e => setEditTitle(e.target.value)}
                  placeholder="Title"
                />
                <textarea
                  className="w-full bg-zinc-800 text-white p-2 rounded text-sm outline-none focus:ring-1 focus:ring-violet-500"
                  value={editDesc}
                  onChange={e => setEditDesc(e.target.value)}
                  placeholder="Description"
                  rows={2}
                />
                <div className="flex flex-wrap gap-2">
                  <select
                    className="bg-zinc-800 text-white p-2 rounded text-sm outline-none"
                    value={editCategory}
                    onChange={e => setEditCategory(e.target.value)}
                  >
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <select
                    className="bg-zinc-800 text-white p-2 rounded text-sm outline-none"
                    value={editVisibility}
                    onChange={e => setEditVisibility(e.target.value as any)}
                  >
                    {VISIBILITY_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                </div>

                {/* Orientation toggle (all categories) */}
                <div className="flex gap-2">
                  {(['landscape', 'vertical'] as const).map(o => (
                    <button
                      key={o}
                      type="button"
                      onClick={() => setEditOrientation(o)}
                      className={`flex-1 p-1.5 rounded text-xs font-medium transition ${editOrientation === o ? 'bg-violet-600 text-white' : 'bg-zinc-800 text-zinc-400'}`}
                    >
                      {o === 'landscape' ? '▭ Landscape' : '▯ Vertical'}
                    </button>
                  ))}
                </div>

                {/* Series fields */}
                {editCategory === 'series' && (
                  <div className="flex gap-2">
                    <input
                      className="flex-1 bg-zinc-800 text-white p-2 rounded text-sm outline-none focus:ring-1 focus:ring-violet-500"
                      placeholder="Series name"
                      value={editSeriesName}
                      onChange={e => setEditSeriesName(e.target.value)}
                    />
                    <input
                      type="number"
                      className="w-20 bg-zinc-800 text-white p-2 rounded text-sm outline-none focus:ring-1 focus:ring-violet-500"
                      placeholder="Ep #"
                      value={editEpNum}
                      onChange={e => setEditEpNum(e.target.value)}
                    />
                  </div>
                )}

                <div className="flex gap-2 items-center pt-1">
                  <button onClick={() => saveEdit(video.id)} className="bg-violet-600 hover:bg-violet-500 text-white px-4 py-1.5 rounded text-sm font-semibold transition">Save</button>
                  <button onClick={() => setEditingId(null)} className="bg-zinc-700 hover:bg-zinc-600 text-white px-4 py-1.5 rounded text-sm transition">Cancel</button>
                  {saveError && <span className="text-red-400 text-xs">{saveError}</span>}
                </div>
              </div>
            ) : (
              /* ── VIEW MODE ── */
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-medium truncate">{video.title}</p>
                <p className="text-zinc-500 text-xs mt-0.5 capitalize flex flex-wrap gap-x-2">
                  <span>{video.category}</span>
                  {video.series_name && <span>· {video.series_name} EP{video.episode_number}</span>}
                  {video.orientation === 'vertical' && <span>· 9:16</span>}
                  {video.featured && <span className="text-amber-400">· ⭐ Featured</span>}
                  <span className={visibilityColor(video.visibility)}>· {visibilityLabel(video.visibility)}</span>
                </p>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  <button onClick={() => startEdit(video)} className="bg-zinc-800 hover:bg-zinc-700 text-white px-2.5 py-1 rounded text-xs transition">Edit</button>

                  {/* Quick visibility toggle */}
                  {role === 'admin' && (
                    <>
                      {(video.visibility === 'public' || !video.visibility) ? (
                        <button onClick={() => setVisibility(video.id, 'private')} className="bg-zinc-800 hover:bg-zinc-700 text-zinc-400 px-2.5 py-1 rounded text-xs transition">Set Private</button>
                      ) : (
                        <button onClick={() => setVisibility(video.id, 'public')} className="bg-zinc-800 hover:bg-green-800 text-green-400 px-2.5 py-1 rounded text-xs transition">Set Public</button>
                      )}
                      {video.featured ? (
                        <button onClick={() => setFeatured(video.id, false)} className="bg-amber-900/40 text-amber-300 px-2.5 py-1 rounded text-xs hover:bg-amber-900/70 transition">★ Unfeature</button>
                      ) : (
                        <button onClick={() => setFeatured(video.id, true)} className="bg-zinc-800 hover:bg-zinc-700 text-zinc-400 px-2.5 py-1 rounded text-xs transition">★ Feature</button>
                      )}
                      <button onClick={() => deleteVideo(video.id)} className="bg-red-900/40 text-red-400 px-2.5 py-1 rounded text-xs hover:bg-red-900/70 transition">Delete</button>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="text-center py-16 text-zinc-600">No videos match your filter.</div>
        )}
      </div>
    </main>
  )
}
