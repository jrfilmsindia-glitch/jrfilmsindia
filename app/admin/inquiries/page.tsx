'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

const STATUSES = ['new', 'contacted', 'in_discussion', 'proposal_sent', 'won', 'lost', 'on_hold'] as const
type Status = typeof STATUSES[number]

const STATUS_LABELS: Record<Status, string> = {
  new: 'New',
  contacted: 'Contacted',
  in_discussion: 'In Discussion',
  proposal_sent: 'Proposal Sent',
  won: 'Won',
  lost: 'Lost',
  on_hold: 'On Hold',
}

const STATUS_COLORS: Record<Status, string> = {
  new: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  contacted: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  in_discussion: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  proposal_sent: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
  won: 'bg-green-500/20 text-green-300 border-green-500/30',
  lost: 'bg-red-500/20 text-red-300 border-red-500/30',
  on_hold: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default function InquiriesPage() {
  const [inquiries, setInquiries] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<any>(null)
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [search, setSearch] = useState('')
  const [savingId, setSavingId] = useState<number | null>(null)
  const [notes, setNotes] = useState('')
  const [editStatus, setEditStatus] = useState<Status>('new')
  const [role, setRole] = useState<string | null>(null)

  useEffect(() => {
    const r = sessionStorage.getItem('jrfilms_role')
    setRole(r)
    load()
  }, [])

  async function load() {
    setLoading(true)
    const res = await fetch('/api/admin/inquiries')
    const data = await res.json()
    setInquiries(data.inquiries || [])
    setLoading(false)
  }

  function openInquiry(inq: any) {
    setSelected(inq)
    setNotes(inq.internal_notes || '')
    setEditStatus(inq.status)
  }

  async function saveInquiry() {
    if (!selected) return
    setSavingId(selected.id)
    await fetch('/api/admin/inquiries', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: selected.id, status: editStatus, internal_notes: notes }),
    })
    await load()
    setSelected((prev: any) => prev ? { ...prev, status: editStatus, internal_notes: notes } : null)
    setSavingId(null)
  }

  if (!role) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-white">Please <a href="/admin" className="text-purple-500 underline">login</a> first.</p>
      </main>
    )
  }

  const filtered = inquiries
    .filter(i => statusFilter === 'all' || i.status === statusFilter)
    .filter(i => !search || [i.name, i.company, i.email, i.inquiry_id, i.project_type].some(
      f => f?.toLowerCase().includes(search.toLowerCase())
    ))

  // Stats
  const counts: Record<string, number> = { all: inquiries.length }
  STATUSES.forEach(s => { counts[s] = inquiries.filter(i => i.status === s).length })

  return (
    <main className="min-h-screen bg-[#0a0710] text-white">
      {/* Top bar */}
      <div className="bg-black/50 backdrop-blur-xl border-b border-white/5 px-6 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link href="/admin/dashboard" className="text-gray-400 hover:text-white text-sm flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/></svg>
            Dashboard
          </Link>
          <h1 className="text-white font-bold text-lg">Project Inquiries</h1>
        </div>
        <Link href="/start-a-project" target="_blank" className="text-xs text-purple-400 hover:underline">
          View Form →
        </Link>
      </div>

      <div className="flex h-[calc(100vh-57px)]">
        {/* Left panel */}
        <div className="w-full max-w-xs xl:max-w-sm flex-shrink-0 border-r border-white/5 flex flex-col">
          {/* Stats strip */}
          <div className="px-4 py-3 border-b border-white/5 flex gap-2 flex-wrap">
            {(['all', 'new', 'won'] as const).map(s => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`text-xs px-2.5 py-1 rounded-lg border transition ${
                  statusFilter === s ? 'bg-purple-600 border-purple-500 text-white' : 'border-white/10 text-gray-400 hover:text-white'
                }`}
              >
                {s === 'all' ? 'All' : STATUS_LABELS[s as Status]} · {counts[s] || 0}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="px-4 py-3 border-b border-white/5">
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search name, email, ID…"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500"
            />
          </div>

          {/* Status filter */}
          <div className="px-4 py-2 border-b border-white/5">
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-xs focus:outline-none"
            >
              <option value="all">All Statuses ({counts.all})</option>
              {STATUSES.map(s => (
                <option key={s} value={s}>{STATUS_LABELS[s]} ({counts[s] || 0})</option>
              ))}
            </select>
          </div>

          {/* Inquiry list */}
          <div className="flex-1 overflow-y-auto">
            {loading ? (
              <div className="p-6 text-gray-500 text-sm">Loading…</div>
            ) : filtered.length === 0 ? (
              <div className="p-6 text-gray-600 text-sm">No inquiries found.</div>
            ) : (
              filtered.map(inq => (
                <button
                  key={inq.id}
                  onClick={() => openInquiry(inq)}
                  className={`w-full text-left px-4 py-4 border-b border-white/5 hover:bg-white/[0.03] transition ${selected?.id === inq.id ? 'bg-purple-600/10 border-l-2 border-l-purple-500' : ''}`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <p className="text-white text-sm font-semibold truncate">{inq.name}</p>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border flex-shrink-0 ${STATUS_COLORS[inq.status as Status] || 'bg-gray-800 text-gray-400 border-gray-700'}`}>
                      {STATUS_LABELS[inq.status as Status] || inq.status}
                    </span>
                  </div>
                  <p className="text-gray-500 text-xs truncate">{inq.company || inq.email}</p>
                  <p className="text-gray-600 text-xs mt-1">{inq.project_type} · {formatDate(inq.created_at)}</p>
                  <p className="text-purple-500 text-[10px] mt-0.5 font-mono">{inq.inquiry_id}</p>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Right panel — detail */}
        <div className="flex-1 overflow-y-auto">
          {!selected ? (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                  </svg>
                </div>
                <p className="text-gray-500 text-sm">Select an inquiry to view details</p>
              </div>
            </div>
          ) : (
            <div className="max-w-2xl mx-auto px-8 py-8">
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <p className="text-purple-400 text-xs font-mono mb-1">{selected.inquiry_id}</p>
                  <h2 className="text-white text-2xl font-bold">{selected.name}</h2>
                  {selected.company && <p className="text-gray-400 text-sm mt-1">{selected.company}</p>}
                </div>
                <span className={`text-xs font-bold px-3 py-1.5 rounded-full border ${STATUS_COLORS[selected.status as Status] || 'bg-gray-800 text-gray-400 border-gray-700'}`}>
                  {STATUS_LABELS[selected.status as Status] || selected.status}
                </span>
              </div>

              <Section title="Contact">
                <Row label="Email"><a href={`mailto:${selected.email}`} className="text-purple-400 hover:underline">{selected.email}</a></Row>
                <Row label="Phone"><a href={`tel:${selected.phone}`} className="text-purple-400 hover:underline">{selected.phone}</a></Row>
                <Row label="Location">{selected.location || '—'}</Row>
                <Row label="Received">{formatDate(selected.created_at)}</Row>
              </Section>

              <Section title="Project">
                <Row label="Type">{selected.project_type}</Row>
                <Row label="Services">{(selected.services_required || []).join(', ') || '—'}</Row>
                <Row label="Timeline">{selected.timeline || '—'}</Row>
                <Row label="Budget">{selected.budget || '—'}</Row>
                {selected.reference_url && (
                  <Row label="Reference"><a href={selected.reference_url} target="_blank" className="text-purple-400 hover:underline truncate block">{selected.reference_url}</a></Row>
                )}
                <Row label="How Heard">{selected.how_heard || '—'}</Row>
              </Section>

              <Section title="Project Description">
                <div className="bg-white/[0.03] border border-white/8 rounded-xl p-4">
                  <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">{selected.description}</p>
                </div>
              </Section>

              {selected.additional_info && (
                <Section title="Additional Information">
                  <div className="bg-white/[0.03] border border-white/8 rounded-xl p-4">
                    <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">{selected.additional_info}</p>
                  </div>
                </Section>
              )}

              {/* Status + Notes */}
              <Section title="Update Status">
                <div className="space-y-4">
                  <select
                    value={editStatus}
                    onChange={e => setEditStatus(e.target.value as Status)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-purple-500"
                  >
                    {STATUSES.map(s => (
                      <option key={s} value={s}>{STATUS_LABELS[s]}</option>
                    ))}
                  </select>
                  <textarea
                    value={notes}
                    onChange={e => setNotes(e.target.value)}
                    placeholder="Internal notes (not visible to client)…"
                    rows={3}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-purple-500 resize-none"
                  />
                  <button
                    onClick={saveInquiry}
                    disabled={savingId === selected.id}
                    className="bg-purple-600 hover:bg-purple-500 disabled:opacity-60 text-white font-semibold px-6 py-2.5 rounded-xl transition text-sm"
                  >
                    {savingId === selected.id ? 'Saving…' : 'Save Changes'}
                  </button>
                </div>
              </Section>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h3 className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-3 border-b border-white/5 pb-2">{title}</h3>
      {children}
    </div>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4 py-2 border-b border-white/[0.04]">
      <span className="text-gray-600 text-xs w-24 flex-shrink-0 pt-0.5">{label}</span>
      <span className="text-gray-200 text-sm flex-1">{children}</span>
    </div>
  )
}
