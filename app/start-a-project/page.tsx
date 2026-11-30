'use client'
import { useState } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const PROJECT_TYPES = [
  'Brand Film', 'Corporate Video', 'Product Video', 'Social Media Content',
  'Reels & Shorts', 'Music Video', 'Short Film', 'Series Production', 'YouTube Content',
  'Commercial / Ad', 'Other',
]

const SERVICES = [
  'Film Production', 'Brand Films', 'Corporate Videos', 'Social Media Content',
  'Reels & Short-Form', 'Music Videos', 'Product Videos', 'YouTube Content',
  'Direction', 'Cinematography', 'Editing & Post Production', 'End-to-End Production',
]

const TIMELINES = [
  'Within 2 weeks', '1 month', '2–3 months', '3–6 months', 'Flexible / Not sure',
]

const BUDGETS = [
  'Below ₹50,000', '₹50,000 – ₹1,00,000', '₹1,00,000 – ₹3,00,000',
  '₹3,00,000 – ₹5,00,000', '₹5,00,000 – ₹10,00,000', '₹10,00,000+', 'Discuss with Team',
]

const HOW_HEARD = [
  'Instagram', 'YouTube', 'Facebook', 'Google Search', 'Word of Mouth',
  'Referral', 'LinkedIn', 'Other',
]

const initial = {
  website: '', // honeypot
  name: '', company: '', email: '', phone: '', location: '',
  project_type: '', services_required: [] as string[], description: '',
  timeline: '', budget: '', reference_url: '', how_heard: '', additional_info: '',
}

type FieldErrors = Partial<Record<keyof typeof initial | 'services_required', string[]>>

export default function StartAProjectPage() {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [inquiryId, setInquiryId] = useState('')
  const [serverError, setServerError] = useState('')

  function set(field: keyof typeof initial, value: string) {
    setForm(f => ({ ...f, [field]: value }))
    setErrors(e => ({ ...e, [field]: undefined }))
  }

  function toggleService(s: string) {
    const current = form.services_required
    const next = current.includes(s) ? current.filter(x => x !== s) : [...current, s]
    setForm(f => ({ ...f, services_required: next }))
    setErrors(e => ({ ...e, services_required: undefined }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setServerError('')
    setSubmitting(true)
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (data.ok) {
        setInquiryId(data.inquiry_id)
        setSubmitted(true)
      } else if (data.errors) {
        setErrors(data.errors as FieldErrors)
      } else {
        setServerError(data.error || 'Something went wrong. Please try again.')
      }
    } catch {
      setServerError('Network error. Please check your connection and try again.')
    }
    setSubmitting(false)
  }

  if (submitted) {
    return (
      <main className="min-h-screen bg-[#0d0d0d] text-white">
        <Navbar />
        <div className="flex items-center justify-center min-h-screen px-6">
          <div className="max-w-lg w-full text-center bg-[#141414] border border-[#c9a84c]/30 rounded-3xl p-8 md:p-12 shadow-2xl">
            <div className="w-16 h-16 rounded-full bg-[#c9a84c]/20 border border-[#c9a84c] flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-[#c9a84c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-label text-[#c9a84c] mb-3">Inquiry Received</p>
            <h1 className="text-2xl md:text-3xl font-extrabold mb-4">Thank you for contacting JR Films India.</h1>
            <p className="text-zinc-400 text-sm leading-relaxed mb-6">
              We have received your project inquiry and will review the details and get back to you with a production plan.
            </p>
            <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 inline-block mb-8">
              <p className="text-zinc-500 text-xs uppercase tracking-wider mb-1">Your Reference ID</p>
              <p className="text-[#c9a84c] text-2xl font-mono font-bold">{inquiryId}</p>
            </div>
            <p className="text-zinc-500 text-xs mb-8">A confirmation has been sent to your email address.</p>
            <div className="flex gap-3 justify-center">
              <Link href="/our-work" className="btn-gold px-6 py-3 rounded-xl text-sm font-bold shadow-lg shadow-yellow-900/20">
                View Our Work
              </Link>
              <Link href="/" className="btn-outline-gold px-6 py-3 rounded-xl text-sm font-semibold">
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#0d0d0d] text-white">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-12 px-6 text-center overflow-hidden bg-[#0d0d0d]">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] rounded-full bg-[#c9a84c]/5 blur-[120px] pointer-events-none" />
        <p className="text-label text-[#c9a84c] mb-4">Production Services</p>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
          Start a Production Project
        </h1>
        <p className="text-zinc-400 text-base max-w-lg mx-auto">
          Tell us about your project vision, timeline, and deliverables. We will review your requirements and provide a structured plan.
        </p>
      </section>

      {/* Form */}
      <section className="max-w-3xl mx-auto px-6 pb-24">
        <form onSubmit={handleSubmit} noValidate className="space-y-10 bg-[#141414] border border-white/[0.08] rounded-3xl p-6 md:p-12 shadow-2xl">
          {/* Honeypot */}
          <input
            type="text"
            value={form.website}
            onChange={e => set('website', e.target.value)}
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
          />

          {/* ── Contact ── */}
          <div>
            <h2 className="text-white font-bold text-lg mb-6 flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-[#c9a84c] text-black text-xs font-bold flex items-center justify-center">1</span>
              Contact Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Field label="Your Name" required error={errors.name?.[0]}>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => set('name', e.target.value)}
                  placeholder="Full Name"
                  className={inputClass(!!errors.name)}
                />
              </Field>
              <Field label="Company / Organization" error={errors.company?.[0]}>
                <input
                  type="text"
                  value={form.company}
                  onChange={e => set('company', e.target.value)}
                  placeholder="Company Name"
                  className={inputClass(!!errors.company)}
                />
              </Field>
              <Field label="Email Address" required error={errors.email?.[0]}>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => set('email', e.target.value)}
                  placeholder="name@example.com"
                  className={inputClass(!!errors.email)}
                />
              </Field>
              <Field label="Phone Number" required error={errors.phone?.[0]}>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={e => set('phone', e.target.value)}
                  placeholder="+91 98765 43210"
                  className={inputClass(!!errors.phone)}
                />
              </Field>
              <Field label="Location / City" error={errors.location?.[0]} className="md:col-span-2">
                <input
                  type="text"
                  value={form.location}
                  onChange={e => set('location', e.target.value)}
                  placeholder="e.g. Mumbai, Pune, Delhi"
                  className={inputClass(!!errors.location)}
                />
              </Field>
            </div>
          </div>

          <div className="h-px bg-white/5" />

          {/* ── Project Details ── */}
          <div>
            <h2 className="text-white font-bold text-lg mb-6 flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-[#c9a84c] text-black text-xs font-bold flex items-center justify-center">2</span>
              Project Details
            </h2>

            <div className="space-y-6">
              <Field label="Project Type" required error={errors.project_type?.[0]}>
                <select
                  value={form.project_type}
                  onChange={e => set('project_type', e.target.value)}
                  className={selectClass(!!errors.project_type)}
                >
                  <option value="">Select project type</option>
                  {PROJECT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </Field>

              {/* Services Required */}
              <div>
                <label className="block text-zinc-300 text-sm font-medium mb-2">
                  Services Required <span className="text-[#c9a84c]">*</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {SERVICES.map(s => {
                    const active = form.services_required.includes(s)
                    return (
                      <button
                        type="button"
                        key={s}
                        onClick={() => toggleService(s)}
                        className={`text-xs px-3.5 py-2 rounded-lg border transition-all duration-150 ${
                          active
                            ? 'bg-[#c9a84c]/15 border-[#c9a84c] text-[#c9a84c] font-semibold'
                            : 'bg-white/5 border-white/10 text-zinc-400 hover:border-white/20 hover:text-white'
                        }`}
                      >
                        {active && '✓ '}
                        {s}
                      </button>
                    )
                  })}
                </div>
                {errors.services_required && (
                  <p className="text-red-400 text-xs mt-1.5">{errors.services_required[0]}</p>
                )}
              </div>

              <Field label="Project Description" required error={errors.description?.[0]}>
                <textarea
                  value={form.description}
                  onChange={e => set('description', e.target.value)}
                  placeholder="Describe your project, objectives, style references, and what you aim to achieve..."
                  rows={4}
                  className={inputClass(!!errors.description) + ' resize-y'}
                />
              </Field>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
              <Field label="Target Timeline" error={errors.timeline?.[0]}>
                <select
                  value={form.timeline}
                  onChange={e => set('timeline', e.target.value)}
                  className={selectClass(!!errors.timeline)}
                >
                  <option value="">Select timeline</option>
                  {TIMELINES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </Field>
              <Field label="Estimated Budget" error={errors.budget?.[0]}>
                <select
                  value={form.budget}
                  onChange={e => set('budget', e.target.value)}
                  className={selectClass(!!errors.budget)}
                >
                  <option value="">Select budget range</option>
                  {BUDGETS.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
              </Field>
              <Field label="Reference Website / Video URL" error={errors.reference_url?.[0]} className="md:col-span-2">
                <input
                  type="url"
                  value={form.reference_url}
                  onChange={e => set('reference_url', e.target.value)}
                  placeholder="https://..."
                  className={inputClass(!!errors.reference_url)}
                />
              </Field>
              <Field label="How did you hear about us?" error={errors.how_heard?.[0]} className="md:col-span-2">
                <select
                  value={form.how_heard}
                  onChange={e => set('how_heard', e.target.value)}
                  className={selectClass(!!errors.how_heard)}
                >
                  <option value="">Select</option>
                  {HOW_HEARD.map(h => <option key={h} value={h}>{h}</option>)}
                </select>
              </Field>
            </div>
          </div>

          <div className="h-px bg-white/5" />

          {/* ── Additional ── */}
          <div>
            <h2 className="text-white font-bold text-lg mb-6 flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-[#c9a84c] text-black text-xs font-bold flex items-center justify-center">3</span>
              Additional Information
            </h2>
            <Field label="Anything else we should know?" error={errors.additional_info?.[0]}>
              <textarea
                value={form.additional_info}
                onChange={e => set('additional_info', e.target.value)}
                placeholder="Any special equipment, locations, or deadline constraints..."
                rows={3}
                className={inputClass(!!errors.additional_info) + ' resize-none'}
              />
            </Field>
          </div>

          {serverError && (
            <div className="bg-red-900/20 border border-red-500/30 rounded-xl px-5 py-4 text-red-400 text-sm">
              {serverError}
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="btn-gold disabled:opacity-60 disabled:cursor-not-allowed px-8 py-4 rounded-xl text-sm font-bold shadow-xl shadow-yellow-900/20 inline-flex items-center gap-2"
            >
              {submitting ? (
                <>
                  <svg className="w-4 h-4 animate-spin text-black" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                  Submitting…
                </>
              ) : (
                <>
                  Submit Project Inquiry
                  <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
                    <path fillRule="evenodd" d="M6.22 4.22a.75.75 0 011.06 0l3.25 3.25a.75.75 0 010 1.06l-3.25 3.25a.75.75 0 01-1.06-1.06L9.19 8 6.22 5.03a.75.75 0 010-1.06z" clipRule="evenodd"/>
                  </svg>
                </>
              )}
            </button>
            <p className="text-zinc-500 text-xs leading-relaxed max-w-xs">
              By submitting, you agree to be contacted by JR Films India regarding your production enquiry.
            </p>
          </div>
        </form>
      </section>

      <Footer />
    </main>
  )
}

function Field({ label, required, error, children, className = '' }: {
  label: string, required?: boolean, error?: string, children: React.ReactNode, className?: string
}) {
  return (
    <div className={className}>
      <label className="block text-zinc-300 text-xs font-semibold uppercase tracking-wider mb-2">
        {label}{required && <span className="text-[#c9a84c] ml-1">*</span>}
      </label>
      {children}
      {error && <p className="text-red-400 text-xs mt-1.5">{error}</p>}
    </div>
  )
}

function inputClass(hasError: boolean) {
  return `w-full bg-[#0d0d0d] border ${hasError ? 'border-red-500' : 'border-white/10'} rounded-xl px-4 py-3 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-[#c9a84c] transition-colors`
}

function selectClass(hasError: boolean) {
  return `w-full bg-[#0d0d0d] border ${hasError ? 'border-red-500' : 'border-white/10'} rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#c9a84c] transition-colors appearance-none`
}
