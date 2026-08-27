'use client'
import { useState } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const PROJECT_TYPES = [
  'Brand Film', 'Corporate Video', 'Product Video', 'Social Media Content',
  'Reels', 'Music Video', 'Short Film', 'Series', 'YouTube Content',
  'Event Video', 'Other',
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
  'Below ₹25,000', '₹25,000 – ₹50,000', '₹50,000 – ₹1 Lakh',
  '₹1 Lakh – ₹3 Lakh', '₹3 Lakh – ₹5 Lakh', '₹5 Lakh+', 'Not sure yet',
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
      <main className="min-h-screen bg-[#08060f] text-white">
        <Navbar />
        <div className="flex items-center justify-center min-h-screen px-6">
          <div className="max-w-lg w-full text-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-purple-400 text-xs font-bold tracking-[0.3em] uppercase mb-4">Inquiry Received</p>
            <h1 className="text-3xl font-extrabold mb-4">Thank you for contacting JR Films India.</h1>
            <p className="text-gray-400 text-base leading-relaxed mb-6">
              We have received your project inquiry and will review the details and get back to you.
            </p>
            <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 inline-block mb-8">
              <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Your Reference</p>
              <p className="text-purple-400 text-2xl font-bold">{inquiryId}</p>
            </div>
            <p className="text-gray-500 text-sm mb-8">A confirmation has been sent to your email.</p>
            <div className="flex gap-3 justify-center">
              <Link href="/our-work" className="bg-purple-600 hover:bg-purple-500 text-white font-semibold px-6 py-3 rounded-xl transition text-sm">
                View Our Work
              </Link>
              <Link href="/" className="bg-white/10 hover:bg-white/15 text-white font-semibold px-6 py-3 rounded-xl transition text-sm">
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#08060f] text-white">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-12 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(124,58,237,0.25),transparent)] pointer-events-none" />
        <p className="text-purple-400 text-xs font-bold tracking-[0.3em] uppercase mb-4">Work With Us</p>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 bg-gradient-to-br from-white via-white to-purple-300 bg-clip-text text-transparent">
          Start a Project
        </h1>
        <p className="text-gray-400 text-base max-w-lg mx-auto">
          Tell us about your project. We'll review the details and get back to you.
        </p>
      </section>

      {/* Form */}
      <section className="max-w-3xl mx-auto px-6 pb-24">
        <form onSubmit={handleSubmit} noValidate className="space-y-10">
          {/* Honeypot — hidden from humans */}
          <input
            type="text"
            name="website"
            value={form.website}
            onChange={e => set('website', e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            style={{ position: 'absolute', left: '-9999px', opacity: 0 }}
          />

          {/* ── Contact Information ── */}
          <div>
            <h2 className="text-white font-bold text-lg mb-6 flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-purple-600 text-white text-xs font-bold flex items-center justify-center">1</span>
              Contact Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="Full Name" required error={errors.name?.[0]}>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => set('name', e.target.value)}
                  placeholder="Your full name"
                  className={inputClass(!!errors.name)}
                />
              </Field>
              <Field label="Company / Brand" error={errors.company?.[0]}>
                <input
                  type="text"
                  value={form.company}
                  onChange={e => set('company', e.target.value)}
                  placeholder="Company or brand name"
                  className={inputClass(!!errors.company)}
                />
              </Field>
              <Field label="Email Address" required error={errors.email?.[0]}>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => set('email', e.target.value)}
                  placeholder="your@email.com"
                  className={inputClass(!!errors.email)}
                />
              </Field>
              <Field label="Phone Number" required error={errors.phone?.[0]}>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={e => set('phone', e.target.value)}
                  placeholder="+91 XXXXX XXXXX"
                  className={inputClass(!!errors.phone)}
                />
              </Field>
              <Field label="Location" error={errors.location?.[0]} className="md:col-span-2">
                <input
                  type="text"
                  value={form.location}
                  onChange={e => set('location', e.target.value)}
                  placeholder="City, State"
                  className={inputClass(!!errors.location)}
                />
              </Field>
            </div>
          </div>

          <div className="h-px bg-white/5" />

          {/* ── Project Type ── */}
          <div>
            <h2 className="text-white font-bold text-lg mb-6 flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-purple-600 text-white text-xs font-bold flex items-center justify-center">2</span>
              Project Information
            </h2>

            <Field label="Project Type" required error={errors.project_type?.[0]} className="mb-4">
              <select
                value={form.project_type}
                onChange={e => set('project_type', e.target.value)}
                className={selectClass(!!errors.project_type)}
              >
                <option value="">Select project type</option>
                {PROJECT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </Field>

            <Field label="Services Required" required error={errors.services_required?.[0]} className="mb-4">
              <div className="flex flex-wrap gap-2 mt-1">
                {SERVICES.map(s => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => toggleService(s)}
                    className={`text-xs font-medium px-3.5 py-2 rounded-lg border transition-all duration-150 ${
                      form.services_required.includes(s)
                        ? 'bg-purple-600 border-purple-500 text-white'
                        : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {errors.services_required?.[0] && (
                <p className="text-red-400 text-xs mt-2">{errors.services_required[0]}</p>
              )}
            </Field>

            <Field label="Project Description" required error={errors.description?.[0]} className="mb-4">
              <textarea
                value={form.description}
                onChange={e => set('description', e.target.value)}
                placeholder="Tell us about your project — what you want to create, the purpose, your audience, and any ideas you have in mind. The more detail, the better."
                rows={5}
                className={inputClass(!!errors.description) + ' resize-none'}
              />
            </Field>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="Expected Timeline" error={errors.timeline?.[0]}>
                <select
                  value={form.timeline}
                  onChange={e => set('timeline', e.target.value)}
                  className={selectClass(!!errors.timeline)}
                >
                  <option value="">Select timeline</option>
                  {TIMELINES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </Field>
              <Field label="Budget Range" error={errors.budget?.[0]}>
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
              <span className="w-7 h-7 rounded-full bg-purple-600 text-white text-xs font-bold flex items-center justify-center">3</span>
              Anything Else?
            </h2>
            <Field label="Additional Information" error={errors.additional_info?.[0]}>
              <textarea
                value={form.additional_info}
                onChange={e => set('additional_info', e.target.value)}
                placeholder="Anything else we should know about your project?"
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
              className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold px-8 py-4 rounded-xl transition-all text-sm shadow-lg shadow-purple-900/40"
            >
              {submitting ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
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
            <p className="text-gray-600 text-xs leading-relaxed max-w-xs">
              By submitting, you agree to be contacted by JR Films India regarding your project.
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
      <label className="block text-gray-300 text-sm font-medium mb-1.5">
        {label}{required && <span className="text-purple-400 ml-1">*</span>}
      </label>
      {children}
      {error && <p className="text-red-400 text-xs mt-1.5">{error}</p>}
    </div>
  )
}

function inputClass(hasError: boolean) {
  return `w-full bg-white/5 border ${hasError ? 'border-red-500/50' : 'border-white/10'} rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-purple-500 transition-colors`
}

function selectClass(hasError: boolean) {
  return `w-full bg-white/5 border ${hasError ? 'border-red-500/50' : 'border-white/10'} rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-purple-500 transition-colors appearance-none`
}
