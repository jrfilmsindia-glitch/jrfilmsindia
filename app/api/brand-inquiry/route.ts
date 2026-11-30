import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { z } from 'zod'
import { sendAdminInquiryNotification, sendCustomerAcknowledgement } from '@/lib/email'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL as string,
  process.env.SUPABASE_SECRET_KEY as string
)

// Simple in-memory rate limit: max 5 submissions per IP per hour
const rateLimitMap = new Map<string, { count: number; resetAt: number }>()

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const entry = rateLimitMap.get(ip)
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + 60 * 60 * 1000 })
    return true
  }
  if (entry.count >= 5) return false
  entry.count++
  return true
}

const BrandInquirySchema = z.object({
  // Honeypot field (hidden from genuine users)
  bot_trap: z.string().max(0, 'Spam detected').optional().or(z.literal('')),
  
  // Brand & Contact
  company: z.string().min(2, 'Company / Brand name is required').max(200),
  name: z.string().min(2, 'Contact person name is required').max(100),
  email: z.string().email('Please enter a valid business email'),
  phone: z.string().min(6, 'Valid phone number is required').max(20),
  website_url: z.string().url('Please enter a valid URL (e.g. https://example.com)').optional().or(z.literal('')),
  industry: z.string().min(1, 'Please select your industry'),
  
  // Campaign Details
  campaign_objective: z.string().min(1, 'Please select a campaign objective'),
  platforms: z.array(z.string()).min(1, 'Please select at least one platform'),
  budget: z.string().min(1, 'Please select an estimated budget range'),
  timeline: z.string().min(1, 'Please select a campaign timeline'),
  additional_info: z.string().max(3000).optional().or(z.literal('')),
})

async function generateInquiryId(): Promise<string> {
  const year = new Date().getFullYear()
  const rand = Math.floor(1000 + Math.random() * 9000)
  return `JR-BRAND-${year}-${rand}`
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: 'Too many submissions. Please try again after an hour.' },
      { status: 429 }
    )
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 })
  }

  const parsed = BrandInquirySchema.safeParse(body)
  if (!parsed.success) {
    const errors = parsed.error.flatten().fieldErrors
    return NextResponse.json({ error: 'Validation failed', errors }, { status: 400 })
  }

  const data = parsed.data

  if (data.bot_trap && data.bot_trap.length > 0) {
    return NextResponse.json({ error: 'Spam detected' }, { status: 400 })
  }

  const inquiry_id = await generateInquiryId()

  const detailedDescription = `[BRAND COLLABORATION ENQUIRY]
Industry: ${data.industry}
Campaign Objective: ${data.campaign_objective}
Interested Platforms: ${data.platforms.join(', ')}
Website: ${data.website_url || 'Not provided'}
Timeline: ${data.timeline}
Budget: ${data.budget}
${data.additional_info ? `\nAdditional Campaign Information:\n${data.additional_info}` : ''}`

  // 1. Save to Supabase inquiries table
  const { error: dbError } = await supabase.from('inquiries').insert({
    inquiry_id,
    name: data.name,
    company: data.company,
    email: data.email,
    phone: data.phone,
    location: `Industry: ${data.industry}`,
    project_type: `Brand Collaboration – ${data.campaign_objective}`,
    services_required: data.platforms,
    description: detailedDescription,
    timeline: data.timeline,
    budget: data.budget,
    reference_url: data.website_url || null,
    how_heard: 'Brand Collaborations Page',
    additional_info: data.additional_info || null,
    status: 'new',
    ip_address: ip,
  })

  if (dbError) {
    console.error('Supabase brand inquiry DB notice (table permissions check recommended):', dbError.message)
  }

  // 2. Dispatch email notifications
  try {
    await Promise.all([
      sendAdminInquiryNotification({
        inquiry_id,
        name: data.name,
        company: data.company,
        email: data.email,
        phone: data.phone,
        location: `Industry: ${data.industry}`,
        project_type: `Brand Collaboration – ${data.campaign_objective}`,
        services_required: data.platforms,
        description: detailedDescription,
        timeline: data.timeline,
        budget: data.budget,
        reference_url: data.website_url || undefined,
        how_heard: 'Brand Collaborations Page',
        additional_info: data.additional_info || undefined,
        created_at: new Date().toISOString(),
      }),
      sendCustomerAcknowledgement(data.email, data.name, inquiry_id),
    ])
  } catch (emailErr) {
    console.error('Email dispatch note:', emailErr)
  }

  return NextResponse.json({ ok: true, inquiry_id })
}
