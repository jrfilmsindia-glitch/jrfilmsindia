import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { z } from 'zod'
import { sendAdminInquiryNotification, sendCustomerAcknowledgement } from '@/lib/email'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL as string,
  process.env.SUPABASE_SECRET_KEY as string
)

// Simple in-memory rate limit: max 3 submissions per IP per hour
const rateLimitMap = new Map<string, { count: number; resetAt: number }>()

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const entry = rateLimitMap.get(ip)
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + 60 * 60 * 1000 })
    return true
  }
  if (entry.count >= 3) return false
  entry.count++
  return true
}

const InquirySchema = z.object({
  // Honeypot — must be empty
  website: z.string().max(0, 'Bot detected'),
  // Contact
  name: z.string().min(2).max(100),
  company: z.string().max(200).optional(),
  email: z.string().email(),
  phone: z.string().min(6).max(20),
  location: z.string().max(200).optional(),
  // Project
  project_type: z.string().min(1),
  services_required: z.array(z.string()).min(1, 'Select at least one service'),
  description: z.string().min(20).max(3000),
  timeline: z.string().optional(),
  budget: z.string().optional(),
  reference_url: z.string().url().optional().or(z.literal('')),
  how_heard: z.string().optional(),
  additional_info: z.string().max(2000).optional(),
})

async function generateInquiryId(): Promise<string> {
  const year = new Date().getFullYear()
  const { count } = await supabase
    .from('inquiries')
    .select('*', { count: 'exact', head: true })
  const seq = String((count || 0) + 1).padStart(4, '0')
  return `JR-${year}-${seq}`
}

export async function POST(req: NextRequest) {
  // Rate limiting
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again later.' },
      { status: 429 }
    )
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  const parsed = InquirySchema.safeParse(body)
  if (!parsed.success) {
    const errors = parsed.error.flatten().fieldErrors
    return NextResponse.json({ error: 'Validation failed', errors }, { status: 400 })
  }

  const { website: _honeypot, ...data } = parsed.data

  const inquiry_id = await generateInquiryId()

  const { error: dbError } = await supabase.from('inquiries').insert({
    inquiry_id,
    name: data.name,
    company: data.company || null,
    email: data.email,
    phone: data.phone,
    location: data.location || null,
    project_type: data.project_type,
    services_required: data.services_required,
    description: data.description,
    timeline: data.timeline || null,
    budget: data.budget || null,
    reference_url: data.reference_url || null,
    how_heard: data.how_heard || null,
    additional_info: data.additional_info || null,
    status: 'new',
    ip_address: ip,
  })

  if (dbError) {
    console.error('Inquiry DB error:', dbError)
    return NextResponse.json({ error: 'Failed to save inquiry' }, { status: 500 })
  }

  // Send emails (don't block response if email fails)
  try {
    await Promise.all([
      sendAdminInquiryNotification({
        inquiry_id,
        ...data,
        services_required: data.services_required,
        created_at: new Date().toISOString(),
      }),
      sendCustomerAcknowledgement(data.email, data.name, inquiry_id),
    ])
  } catch (emailError) {
    // Log but don't fail — inquiry is already saved
    console.error('Email send error:', emailError)
  }

  return NextResponse.json({ ok: true, inquiry_id })
}
