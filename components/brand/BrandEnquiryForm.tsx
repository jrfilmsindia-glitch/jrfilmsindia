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
  { id: 'digital_video', label: 'Dedicated Video Production' },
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
      <div className="bg-[#141414] border border-[#c9a84c]/30 rounded-3xl p-8 md:p-12 text-center max-w-2xl mx-auto shadow-2xl shadow-yellow-900/10">
        <div className="w-16 h-16 rounded-full bg-[#c9a84c]/20 border border-[#c9a84c] flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-[#c9a84c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p className="text-label text-[#c9a84c] mb-3">Enquiry Submitted</p>
        <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-4">
          Thank you for reaching out to JR Films India.
        </h3>
        <p className="text-zinc-400 text-sm md:text-base leading-relaxed mb-6">
          Your brand collaboration enquiry has been received by our commercial partnerships desk. Our team will review your objectives and contact you with a tailored proposal.
        </p>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-8 inline-block">
          <p className="text-xs uppercase tracking-wider text-zinc-500 mb-1">Enquiry Reference Number</p>
          <p className="text-xl md:text-2xl font-mono font-bold text-[#c9a84c]">{submittedId}</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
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
            className="btn-outline-gold px-6 py-3 rounded-xl text-sm font-semibold"
          >
            Submit Another Enquiry
          </button>
          <a
            href="mailto:jrftunetalkies@gmail.com"
            className="btn-gold px-6 py-3 rounded-xl text-sm font-bold"
          >
            Email Partnership Desk Directly
          </a>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="bg-[#141414] border border-white/[0.08] rounded-3xl p-6 md:p-12 max-w-4xl mx-auto shadow-2xl">
      {/* Honeypot field for bot protection */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="bot_trap">Leave this blank</label>
        <input
          id="bot_trap"
          type="text"
          value={formData.bot_trap}
          onChange={e => setFormData({ ...formData, bot_trap: e.target.value })}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="mb-8 pb-6 border-b border-white/[0.06]">
        <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
          Brand Partnership Enquiry Form
        </h3>
        <p className="text-zinc-400 text-sm">
          Please fill out the form below. Our brand strategy team will review your requirements and respond within 24 business hours.
        </p>
      </div>

      {serverError && (
        <div className="mb-8 p-4 rounded-xl bg-red-900/20 border border-red-500/30 text-red-300 text-sm">
          {serverError}
        </div>
      )}

      {/* SECTION 1: Brand & Contact Info */}
      <div className="mb-10">
        <h4 className="text-xs font-bold tracking-[0.2em] text-[#c9a84c] uppercase mb-4 flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-[#c9a84c]/20 border border-[#c9a84c] text-[#c9a84c] text-[10px] flex items-center justify-center font-bold">1</span>
          Brand &amp; Contact Details
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-zinc-300 text-xs font-semibold uppercase tracking-wider mb-2">
              Company / Brand Name <span className="text-[#c9a84c]">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.company}
              onChange={e => setFormData({ ...formData, company: e.target.value })}
              placeholder="e.g. Tata Consumer, Zepto, Regional Brand"
              className={`w-full bg-[#0d0d0d] border ${fieldErrors.company ? 'border-red-500' : 'border-white/10'} rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#c9a84c] transition-colors`}
            />
            {fieldErrors.company && <p className="text-xs text-red-400 mt-1">{fieldErrors.company[0]}</p>}
          </div>

          <div>
            <label className="block text-zinc-300 text-xs font-semibold uppercase tracking-wider mb-2">
              Contact Person <span className="text-[#c9a84c]">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
              placeholder="Full Name / Designation"
              className={`w-full bg-[#0d0d0d] border ${fieldErrors.name ? 'border-red-500' : 'border-white/10'} rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#c9a84c] transition-colors`}
            />
            {fieldErrors.name && <p className="text-xs text-red-400 mt-1">{fieldErrors.name[0]}</p>}
          </div>

          <div>
            <label className="block text-zinc-300 text-xs font-semibold uppercase tracking-wider mb-2">
              Business Email <span className="text-[#c9a84c]">*</span>
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={e => setFormData({ ...formData, email: e.target.value })}
              placeholder="name@company.com"
              className={`w-full bg-[#0d0d0d] border ${fieldErrors.email ? 'border-red-500' : 'border-white/10'} rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#c9a84c] transition-colors`}
            />
            {fieldErrors.email && <p className="text-xs text-red-400 mt-1">{fieldErrors.email[0]}</p>}
          </div>

          <div>
            <label className="block text-zinc-300 text-xs font-semibold uppercase tracking-wider mb-2">
              Phone Number <span className="text-[#c9a84c]">*</span>
            </label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={e => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+91 98765 43210"
              className={`w-full bg-[#0d0d0d] border ${fieldErrors.phone ? 'border-red-500' : 'border-white/10'} rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#c9a84c] transition-colors`}
            />
            {fieldErrors.phone && <p className="text-xs text-red-400 mt-1">{fieldErrors.phone[0]}</p>}
          </div>

          <div>
            <label className="block text-zinc-300 text-xs font-semibold uppercase tracking-wider mb-2">
              Brand Website / Social Link
            </label>
            <input
              type="url"
              value={formData.website_url}
              onChange={e => setFormData({ ...formData, website_url: e.target.value })}
              placeholder="https://brand.com"
              className={`w-full bg-[#0d0d0d] border ${fieldErrors.website_url ? 'border-red-500' : 'border-white/10'} rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#c9a84c] transition-colors`}
            />
            {fieldErrors.website_url && <p className="text-xs text-red-400 mt-1">{fieldErrors.website_url[0]}</p>}
          </div>

          <div>
            <label className="block text-zinc-300 text-xs font-semibold uppercase tracking-wider mb-2">
              Industry Sector <span className="text-[#c9a84c]">*</span>
            </label>
            <select
              required
              value={formData.industry}
              onChange={e => setFormData({ ...formData, industry: e.target.value })}
              className={`w-full bg-[#0d0d0d] border ${fieldErrors.industry ? 'border-red-500' : 'border-white/10'} rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#c9a84c] transition-colors`}
            >
              <option value="">Select your industry</option>
              {INDUSTRIES.map(ind => (
                <option key={ind} value={ind}>{ind}</option>
              ))}
            </select>
            {fieldErrors.industry && <p className="text-xs text-red-400 mt-1">{fieldErrors.industry[0]}</p>}
          </div>
        </div>
      </div>

      {/* SECTION 2: Campaign Objective & Platforms */}
      <div className="mb-10 pt-6 border-t border-white/[0.06]">
        <h4 className="text-xs font-bold tracking-[0.2em] text-[#c9a84c] uppercase mb-4 flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-[#c9a84c]/20 border border-[#c9a84c] text-[#c9a84c] text-[10px] flex items-center justify-center font-bold">2</span>
          Campaign Objective &amp; Platforms
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-zinc-300 text-xs font-semibold uppercase tracking-wider mb-2">
              Primary Campaign Objective <span className="text-[#c9a84c]">*</span>
            </label>
            <select
              required
              value={formData.campaign_objective}
              onChange={e => setFormData({ ...formData, campaign_objective: e.target.value })}
              className={`w-full bg-[#0d0d0d] border ${fieldErrors.campaign_objective ? 'border-red-500' : 'border-white/10'} rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#c9a84c] transition-colors`}
            >
              <option value="">Select campaign objective</option>
              {CAMPAIGN_OBJECTIVES.map(obj => (
                <option key={obj} value={obj}>{obj}</option>
              ))}
            </select>
            {fieldErrors.campaign_objective && <p className="text-xs text-red-400 mt-1">{fieldErrors.campaign_objective[0]}</p>}
          </div>

          <div>
            <label className="block text-zinc-300 text-xs font-semibold uppercase tracking-wider mb-2">
              Campaign Timeline <span className="text-[#c9a84c]">*</span>
            </label>
            <select
              required
              value={formData.timeline}
              onChange={e => setFormData({ ...formData, timeline: e.target.value })}
              className={`w-full bg-[#0d0d0d] border ${fieldErrors.timeline ? 'border-red-500' : 'border-white/10'} rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#c9a84c] transition-colors`}
            >
              <option value="">Select intended timeline</option>
              {TIMELINES.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            {fieldErrors.timeline && <p className="text-xs text-red-400 mt-1">{fieldErrors.timeline[0]}</p>}
          </div>
        </div>

        <div>
          <label className="block text-zinc-300 text-xs font-semibold uppercase tracking-wider mb-3">
            Interested Platforms &amp; Formats (Select all that apply) <span className="text-[#c9a84c]">*</span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {PLATFORMS.map(p => {
              const checked = formData.platforms.includes(p.label)
              return (
                <button
                  type="button"
                  key={p.id}
                  onClick={() => handlePlatformToggle(p.label)}
                  className={`text-left p-3.5 rounded-xl border text-sm transition-all duration-150 flex items-center justify-between ${
                    checked
                      ? 'border-[#c9a84c] bg-[#c9a84c]/10 text-white font-medium'
                      : 'border-white/10 bg-[#0d0d0d] text-zinc-400 hover:border-white/20'
                  }`}
                >
                  <span>{p.label}</span>
                  <span className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] ${
                    checked ? 'border-[#c9a84c] bg-[#c9a84c] text-black font-bold' : 'border-zinc-600'
                  }`}>
                    {checked ? '✓' : ''}
                  </span>
                </button>
              )
            })}
          </div>
          {fieldErrors.platforms && <p className="text-xs text-red-400 mt-1.5">{fieldErrors.platforms[0]}</p>}
        </div>
      </div>

      {/* SECTION 3: Budget & Additional Notes */}
      <div className="mb-10 pt-6 border-t border-white/[0.06]">
        <h4 className="text-xs font-bold tracking-[0.2em] text-[#c9a84c] uppercase mb-4 flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-[#c9a84c]/20 border border-[#c9a84c] text-[#c9a84c] text-[10px] flex items-center justify-center font-bold">3</span>
          Estimated Budget &amp; Campaign Brief
        </h4>

        <div className="mb-6">
          <label className="block text-zinc-300 text-xs font-semibold uppercase tracking-wider mb-2">
            Estimated Budget Range (INR) <span className="text-[#c9a84c]">*</span>
          </label>
          <select
            required
            value={formData.budget}
            onChange={e => setFormData({ ...formData, budget: e.target.value })}
            className={`w-full bg-[#0d0d0d] border ${fieldErrors.budget ? 'border-red-500' : 'border-white/10'} rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#c9a84c] transition-colors`}
          >
            <option value="">Select budget range</option>
            {BUDGET_RANGES.map(b => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
          {fieldErrors.budget && <p className="text-xs text-red-400 mt-1">{fieldErrors.budget[0]}</p>}
        </div>

        <div>
          <label className="block text-zinc-300 text-xs font-semibold uppercase tracking-wider mb-2">
            Campaign Brief / Additional Information
          </label>
          <textarea
            rows={4}
            value={formData.additional_info}
            onChange={e => setFormData({ ...formData, additional_info: e.target.value })}
            placeholder="Tell us about your campaign goals, target audience, deliverables, or any specific messaging requirements..."
            className="w-full bg-[#0d0d0d] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#c9a84c] transition-colors resize-y"
          />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/[0.06]">
        <p className="text-zinc-500 text-xs">
          🔒 Direct submission to JR Films India Commercial Desk. No spam guaranteed.
        </p>

        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto btn-gold px-8 py-4 rounded-xl text-sm font-bold shadow-xl shadow-yellow-900/20 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {submitting ? (
            <>
              <svg className="w-4 h-4 animate-spin text-black" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
              </svg>
              Submitting Enquiry...
            </>
          ) : (
            <>
              Submit Brand Partnership Enquiry
              <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
                <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/>
              </svg>
            </>
          )}
        </button>
      </div>
    </form>
  )
}
