'use client'

import { useState } from 'react'

const CAMPAIGN_OBJECTIVES = [
  'Social Media Promotion',
  'YouTube Integration',
  'Sponsored Entertainment',
  'Product Placement',
  'Regional Brand Campaign',
  'Video Production',
  'Long-Term Partnership',
]

const PLATFORMS = [
  { id: 'youtube', label: 'YouTube (100K+ Subscribers)' },
  { id: 'instagram', label: 'Instagram (300K+ Followers)' },
  { id: 'facebook', label: 'Facebook (300K+ Followers)' },
  { id: 'digital_video', label: 'Custom Video Production' },
]

const INDUSTRIES = [
  'FMCG & Consumer Goods',
  'Fashion & Lifestyle',
  'Technology & Apps',
  'Automotive & Mobility',
  'Education & EdTech',
  'Finance & FinTech',
  'Food & Beverages / Hospitality',
  'Real Estate & Infrastructure',
  'Media, Entertainment & OTT',
  'Health & Wellness',
  'Regional Retail & Services',
  'Other',
]

const BUDGET_RANGES = [
  'Under ₹50,000',
  '₹50,000 – ₹1,00,000',
  '₹1,00,000 – ₹3,00,000',
  '₹3,00,000 – ₹5,00,000',
  '₹5,00,000 – ₹10,00,000',
  '₹10,00,000+',
  'Custom / Discuss with Team',
]

const TIMELINES = [
  'Immediate (Within 2 Weeks)',
  'Next 30 Days',
  '1 – 3 Months',
  'Quarterly / Long-Term',
  'Planning Ahead / Flexible',
]

export default function BrandEnquiryForm() {
  const [formData, setFormData] = useState({
    bot_trap: '',
    company: '',
    name: '',
    email: '',
    phone: '',
    website_url: '',
    industry: '',
    campaign_objective: '',
    platforms: [] as string[],
    budget: '',
    timeline: '',
    additional_info: '',
  })

  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submittedId, setSubmittedId] = useState<string | null>(null)
  const [serverError, setServerError] = useState<string | null>(null)

  const handlePlatformToggle = (platformLabel: string) => {
    setFormData(prev => {
      const exists = prev.platforms.includes(platformLabel)
      const updated = exists
        ? prev.platforms.filter(p => p !== platformLabel)
        : [...prev.platforms, platformLabel]
      return { ...prev, platforms: updated }
    })
    if (fieldErrors.platforms) {
      setFieldErrors(prev => ({ ...prev, platforms: [] }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setServerError(null)
    setFieldErrors({})
    setSubmitting(true)

    try {
      const res = await fetch('/api/brand-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await res.json()

      if (res.ok && data.ok) {
        setSubmittedId(data.inquiry_id)
      } else if (data.errors) {
        setFieldErrors(data.errors)
        setServerError('Please review the highlighted fields below.')
      } else {
        setServerError(data.error || 'Something went wrong. Please try again.')
      }
    } catch {
      setServerError('Network error. Please check your internet connection and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submittedId) {
    return (
      <div className="bg-[#121215] border border-[#c9a84c]/30 rounded-2xl p-8 text-center max-w-xl mx-auto">
        <div className="w-12 h-12 rounded-full bg-[#c9a84c]/20 border border-[#c9a84c] flex items-center justify-center mx-auto mb-4">
          <svg className="w-6 h-6 text-[#c9a84c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p className="text-[11px] font-mono text-[#c9a84c] uppercase tracking-wider mb-2">Enquiry Received</p>
        <h3 className="text-xl font-semibold text-white mb-2">
          Thank you for reaching out.
        </h3>
        <p className="text-zinc-400 text-xs leading-relaxed mb-6">
          Your brand collaboration enquiry has been routed to our commercial partnerships team. We will review your objectives and contact you shortly.
        </p>

        <div className="bg-white/[0.03] border border-white/10 rounded-xl p-3 mb-6 inline-block">
          <p className="text-[10px] uppercase tracking-wider text-zinc-500 mb-0.5">Reference ID</p>
          <p className="text-lg font-mono font-bold text-[#dfc17b]">{submittedId}</p>
        </div>

        <div className="flex gap-3 justify-center">
          <button
            onClick={() => {
              setSubmittedId(null)
              setFormData({
                bot_trap: '',
                company: '',
                name: '',
                email: '',
                phone: '',
                website_url: '',
                industry: '',
                campaign_objective: '',
                platforms: [],
                budget: '',
                timeline: '',
                additional_info: '',
              })
            }}
            className="btn-outline-gold px-5 py-2.5 rounded-lg text-xs font-medium"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="bg-[#121215] border border-white/[0.08] rounded-2xl p-6 md:p-8 max-w-3xl mx-auto">
      {/* Honeypot field */}
      <div className="hidden" aria-hidden="true">
        <input
          id="bot_trap"
          type="text"
          value={formData.bot_trap}
          onChange={e => setFormData({ ...formData, bot_trap: e.target.value })}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="mb-6 pb-4 border-b border-white/[0.06]">
        <h3 className="text-base font-semibold text-white mb-1">
          Brand Partnership Enquiry Form
        </h3>
        <p className="text-zinc-400 text-xs">
          Fill out the brief below and our commercial partnerships team will respond within 24 hours.
        </p>
      </div>

      {serverError && (
        <div className="mb-6 p-3 rounded-lg bg-red-900/20 border border-red-500/30 text-red-300 text-xs">
          {serverError}
        </div>
      )}

      {/* SECTION 1: Brand & Contact Info */}
      <div className="mb-6">
        <p className="text-[11px] font-mono font-semibold text-[#c9a84c] uppercase tracking-wider mb-3">
          01. Brand &amp; Contact Details
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-zinc-300 text-[11px] font-semibold uppercase tracking-wider mb-1.5">
              Company / Brand Name <span className="text-[#c9a84c]">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.company}
              onChange={e => setFormData({ ...formData, company: e.target.value })}
              placeholder="e.g. Brand Name"
              className={`w-full bg-[#09090b] border ${fieldErrors.company ? 'border-red-500' : 'border-white/10'} rounded-lg px-3 py-2.5 text-white text-xs focus:outline-none focus:border-[#c9a84c] transition-colors`}
            />
            {fieldErrors.company && <p className="text-[11px] text-red-400 mt-1">{fieldErrors.company[0]}</p>}
          </div>

          <div>
            <label className="block text-zinc-300 text-[11px] font-semibold uppercase tracking-wider mb-1.5">
              Contact Person <span className="text-[#c9a84c]">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
              placeholder="Full Name"
              className={`w-full bg-[#09090b] border ${fieldErrors.name ? 'border-red-500' : 'border-white/10'} rounded-lg px-3 py-2.5 text-white text-xs focus:outline-none focus:border-[#c9a84c] transition-colors`}
            />
            {fieldErrors.name && <p className="text-[11px] text-red-400 mt-1">{fieldErrors.name[0]}</p>}
          </div>

          <div>
            <label className="block text-zinc-300 text-[11px] font-semibold uppercase tracking-wider mb-1.5">
              Business Email <span className="text-[#c9a84c]">*</span>
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={e => setFormData({ ...formData, email: e.target.value })}
              placeholder="name@company.com"
              className={`w-full bg-[#09090b] border ${fieldErrors.email ? 'border-red-500' : 'border-white/10'} rounded-lg px-3 py-2.5 text-white text-xs focus:outline-none focus:border-[#c9a84c] transition-colors`}
            />
            {fieldErrors.email && <p className="text-[11px] text-red-400 mt-1">{fieldErrors.email[0]}</p>}
          </div>

          <div>
            <label className="block text-zinc-300 text-[11px] font-semibold uppercase tracking-wider mb-1.5">
              Phone Number <span className="text-[#c9a84c]">*</span>
            </label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={e => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+91 98765 43210"
              className={`w-full bg-[#09090b] border ${fieldErrors.phone ? 'border-red-500' : 'border-white/10'} rounded-lg px-3 py-2.5 text-white text-xs focus:outline-none focus:border-[#c9a84c] transition-colors`}
            />
            {fieldErrors.phone && <p className="text-[11px] text-red-400 mt-1">{fieldErrors.phone[0]}</p>}
          </div>

          <div>
            <label className="block text-zinc-300 text-[11px] font-semibold uppercase tracking-wider mb-1.5">
              Brand Website / Social Link
            </label>
            <input
              type="url"
              value={formData.website_url}
              onChange={e => setFormData({ ...formData, website_url: e.target.value })}
              placeholder="https://brand.com"
              className={`w-full bg-[#09090b] border ${fieldErrors.website_url ? 'border-red-500' : 'border-white/10'} rounded-lg px-3 py-2.5 text-white text-xs focus:outline-none focus:border-[#c9a84c] transition-colors`}
            />
          </div>

          <div>
            <label className="block text-zinc-300 text-[11px] font-semibold uppercase tracking-wider mb-1.5">
              Industry Sector <span className="text-[#c9a84c]">*</span>
            </label>
            <select
              required
              value={formData.industry}
              onChange={e => setFormData({ ...formData, industry: e.target.value })}
              className={`w-full bg-[#09090b] border ${fieldErrors.industry ? 'border-red-500' : 'border-white/10'} rounded-lg px-3 py-2.5 text-white text-xs focus:outline-none focus:border-[#c9a84c] transition-colors`}
            >
              <option value="">Select industry</option>
              {INDUSTRIES.map(ind => (
                <option key={ind} value={ind}>{ind}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* SECTION 2: Campaign Objective & Platforms */}
      <div className="mb-6 pt-5 border-t border-white/[0.06]">
        <p className="text-[11px] font-mono font-semibold text-[#c9a84c] uppercase tracking-wider mb-3">
          02. Campaign Objective &amp; Format
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-zinc-300 text-[11px] font-semibold uppercase tracking-wider mb-1.5">
              Campaign Objective <span className="text-[#c9a84c]">*</span>
            </label>
            <select
              required
              value={formData.campaign_objective}
              onChange={e => setFormData({ ...formData, campaign_objective: e.target.value })}
              className={`w-full bg-[#09090b] border ${fieldErrors.campaign_objective ? 'border-red-500' : 'border-white/10'} rounded-lg px-3 py-2.5 text-white text-xs focus:outline-none focus:border-[#c9a84c] transition-colors`}
            >
              <option value="">Select objective</option>
              {CAMPAIGN_OBJECTIVES.map(obj => (
                <option key={obj} value={obj}>{obj}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-zinc-300 text-[11px] font-semibold uppercase tracking-wider mb-1.5">
              Timeline <span className="text-[#c9a84c]">*</span>
            </label>
            <select
              required
              value={formData.timeline}
              onChange={e => setFormData({ ...formData, timeline: e.target.value })}
              className={`w-full bg-[#09090b] border ${fieldErrors.timeline ? 'border-red-500' : 'border-white/10'} rounded-lg px-3 py-2.5 text-white text-xs focus:outline-none focus:border-[#c9a84c] transition-colors`}
            >
              <option value="">Select timeline</option>
              {TIMELINES.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-zinc-300 text-[11px] font-semibold uppercase tracking-wider mb-2">
            Interested Platforms <span className="text-[#c9a84c]">*</span>
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {PLATFORMS.map(p => {
              const checked = formData.platforms.includes(p.label)
              return (
                <button
                  type="button"
                  key={p.id}
                  onClick={() => handlePlatformToggle(p.label)}
                  className={`text-left p-2.5 rounded-lg border text-xs transition-colors flex items-center justify-between ${
                    checked
                      ? 'border-[#c9a84c] bg-[#c9a84c]/10 text-white font-medium'
                      : 'border-white/10 bg-[#09090b] text-zinc-400 hover:border-white/20'
                  }`}
                >
                  <span className="text-[11px]">{p.label.split(' ')[0]}</span>
                  <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center text-[9px] ${
                    checked ? 'border-[#c9a84c] bg-[#c9a84c] text-black font-bold' : 'border-zinc-600'
                  }`}>
                    {checked ? '✓' : ''}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* SECTION 3: Budget & Notes */}
      <div className="mb-6 pt-5 border-t border-white/[0.06]">
        <p className="text-[11px] font-mono font-semibold text-[#c9a84c] uppercase tracking-wider mb-3">
          03. Budget &amp; Brief
        </p>

        <div className="mb-4">
          <label className="block text-zinc-300 text-[11px] font-semibold uppercase tracking-wider mb-1.5">
            Budget Range <span className="text-[#c9a84c]">*</span>
          </label>
          <select
            required
            value={formData.budget}
            onChange={e => setFormData({ ...formData, budget: e.target.value })}
            className={`w-full bg-[#09090b] border ${fieldErrors.budget ? 'border-red-500' : 'border-white/10'} rounded-lg px-3 py-2.5 text-white text-xs focus:outline-none focus:border-[#c9a84c] transition-colors`}
          >
            <option value="">Select budget range</option>
            {BUDGET_RANGES.map(b => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-zinc-300 text-[11px] font-semibold uppercase tracking-wider mb-1.5">
            Brief Notes (Optional)
          </label>
          <textarea
            rows={3}
            value={formData.additional_info}
            onChange={e => setFormData({ ...formData, additional_info: e.target.value })}
            placeholder="Key messaging goals, product details, deliverables..."
            className="w-full bg-[#09090b] border border-white/10 rounded-lg px-3 py-2.5 text-white text-xs focus:outline-none focus:border-[#c9a84c] transition-colors resize-y"
          />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-white/[0.06]">
        <p className="text-zinc-500 text-[11px]">
          Direct commercial routing to jrftunetalkies@gmail.com
        </p>

        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto btn-gold px-6 py-2.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 disabled:opacity-60"
        >
          {submitting ? 'Submitting...' : 'Submit Partnership Enquiry →'}
        </button>
      </div>
    </form>
  )
}
