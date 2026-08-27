import { Resend } from 'resend'

function getResend() {
  return new Resend(process.env.RESEND_API_KEY || 'placeholder')
}

const FROM = 'JR Films India <onboarding@resend.dev>'
const REPLY_TO = 'jrftunetalkies@gmail.com'

export async function sendAdminInquiryNotification(inquiry: {
  inquiry_id: string
  name: string
  company?: string
  email: string
  phone: string
  location?: string
  project_type: string
  services_required: string[]
  description: string
  timeline?: string
  budget?: string
  reference_url?: string
  how_heard?: string
  additional_info?: string
  created_at: string
}) {
  const recipientEmail = process.env.INQUIRY_RECIPIENT_EMAIL || 'jrftunetalkies@gmail.com'
  const adminUrl = process.env.NEXT_PUBLIC_SITE_URL
    ? `${process.env.NEXT_PUBLIC_SITE_URL}/admin/inquiries/${inquiry.inquiry_id}`
    : `https://www.jrfilmsindia.com/admin/inquiries/${inquiry.inquiry_id}`

  const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#0a0710;font-family:system-ui,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0a0710;padding:32px 16px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#12101a;border-radius:16px;border:1px solid rgba(255,255,255,0.08);overflow:hidden;">
        <!-- Header -->
        <tr><td style="background:linear-gradient(135deg,#7c3aed,#db2777);padding:28px 32px;">
          <p style="margin:0;color:rgba(255,255,255,0.7);font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;">JR Films India</p>
          <h1 style="margin:8px 0 0;color:#fff;font-size:22px;font-weight:800;">New Project Inquiry</h1>
          <p style="margin:6px 0 0;color:rgba(255,255,255,0.8);font-size:14px;">${inquiry.inquiry_id}</p>
        </td></tr>
        <!-- Body -->
        <tr><td style="padding:32px;">
          <!-- Contact -->
          <h2 style="margin:0 0 16px;color:#fff;font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;border-bottom:1px solid rgba(255,255,255,0.08);padding-bottom:8px;">Contact</h2>
          <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
            ${row('Name', inquiry.name)}
            ${row('Company', inquiry.company || '—')}
            ${row('Email', `<a href="mailto:${inquiry.email}" style="color:#a78bfa;">${inquiry.email}</a>`)}
            ${row('Phone', inquiry.phone)}
            ${row('Location', inquiry.location || '—')}
          </table>
          <!-- Project -->
          <h2 style="margin:0 0 16px;color:#fff;font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;border-bottom:1px solid rgba(255,255,255,0.08);padding-bottom:8px;">Project</h2>
          <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
            ${row('Project Type', inquiry.project_type)}
            ${row('Services', inquiry.services_required.join(', ') || '—')}
            ${row('Timeline', inquiry.timeline || '—')}
            ${row('Budget', inquiry.budget || '—')}
            ${row('Reference URL', inquiry.reference_url ? `<a href="${inquiry.reference_url}" style="color:#a78bfa;">${inquiry.reference_url}</a>` : '—')}
            ${row('How Heard', inquiry.how_heard || '—')}
          </table>
          <!-- Description -->
          <h2 style="margin:0 0 12px;color:#fff;font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;border-bottom:1px solid rgba(255,255,255,0.08);padding-bottom:8px;">Project Description</h2>
          <p style="margin:0 0 24px;color:#d1d5db;font-size:15px;line-height:1.7;background:rgba(255,255,255,0.04);border-radius:8px;padding:16px;">${inquiry.description.replace(/\n/g, '<br>')}</p>
          ${inquiry.additional_info ? `
          <h2 style="margin:0 0 12px;color:#fff;font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;border-bottom:1px solid rgba(255,255,255,0.08);padding-bottom:8px;">Additional Information</h2>
          <p style="margin:0 0 24px;color:#d1d5db;font-size:15px;line-height:1.7;background:rgba(255,255,255,0.04);border-radius:8px;padding:16px;">${inquiry.additional_info.replace(/\n/g, '<br>')}</p>
          ` : ''}
          <!-- CTA -->
          <div style="text-align:center;margin-top:8px;">
            <a href="${adminUrl}" style="display:inline-block;background:linear-gradient(135deg,#7c3aed,#db2777);color:#fff;font-weight:700;font-size:14px;padding:14px 32px;border-radius:50px;text-decoration:none;">View in Admin Panel</a>
          </div>
        </td></tr>
        <!-- Footer -->
        <tr><td style="padding:16px 32px;border-top:1px solid rgba(255,255,255,0.06);text-align:center;">
          <p style="margin:0;color:#4b5563;font-size:12px;">JR Films India · jrftunetalkies@gmail.com</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>
`

  return getResend().emails.send({
    from: FROM,
    to: recipientEmail,
    replyTo: inquiry.email,
    subject: `New Project Inquiry – JR Films India – ${inquiry.inquiry_id}`,
    html,
  })
}

export async function sendCustomerAcknowledgement(to: string, name: string, inquiryId: string) {
  const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#0a0710;font-family:system-ui,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0a0710;padding:32px 16px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#12101a;border-radius:16px;border:1px solid rgba(255,255,255,0.08);overflow:hidden;">
        <!-- Header -->
        <tr><td style="background:linear-gradient(135deg,#7c3aed,#db2777);padding:36px 32px;text-align:center;">
          <p style="margin:0;color:rgba(255,255,255,0.7);font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;">JR Films India</p>
          <h1 style="margin:12px 0 0;color:#fff;font-size:26px;font-weight:800;">Thank you, ${name}.</h1>
        </td></tr>
        <!-- Body -->
        <tr><td style="padding:36px 32px;">
          <p style="margin:0 0 20px;color:#d1d5db;font-size:16px;line-height:1.7;">We have received your project inquiry and our team will review the details carefully.</p>
          <div style="background:rgba(124,58,237,0.1);border:1px solid rgba(124,58,237,0.3);border-radius:12px;padding:20px 24px;margin-bottom:24px;">
            <p style="margin:0;color:#9ca3af;font-size:12px;text-transform:uppercase;letter-spacing:0.1em;">Your Inquiry Reference</p>
            <p style="margin:6px 0 0;color:#a78bfa;font-size:20px;font-weight:800;letter-spacing:0.05em;">${inquiryId}</p>
          </div>
          <p style="margin:0 0 20px;color:#9ca3af;font-size:14px;line-height:1.7;">We appreciate you considering JR Films India for your project. Our team will review your requirements and reach out to you.</p>
          <p style="margin:0 0 32px;color:#9ca3af;font-size:14px;line-height:1.7;">In the meantime, feel free to explore our work at <a href="https://www.jrfilmsindia.com/our-work" style="color:#a78bfa;text-decoration:none;">jrfilmsindia.com</a>.</p>
          <div style="text-align:center;">
            <a href="https://www.jrfilmsindia.com/our-work" style="display:inline-block;background:linear-gradient(135deg,#7c3aed,#db2777);color:#fff;font-weight:700;font-size:14px;padding:14px 32px;border-radius:50px;text-decoration:none;">View Our Work</a>
          </div>
        </td></tr>
        <!-- Footer -->
        <tr><td style="padding:16px 32px;border-top:1px solid rgba(255,255,255,0.06);text-align:center;">
          <p style="margin:0;color:#4b5563;font-size:12px;">JR Films India · Film & Content Production House</p>
          <p style="margin:6px 0 0;color:#4b5563;font-size:12px;">jrftunetalkies@gmail.com · jrfilmsindia.com</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>
`

  return getResend().emails.send({
    from: FROM,
    to,
    replyTo: REPLY_TO,
    subject: 'Thank you for contacting JR Films India',
    html,
  })
}

function row(label: string, value: string) {
  return `<tr>
    <td style="padding:6px 0;color:#6b7280;font-size:13px;width:140px;vertical-align:top;">${label}</td>
    <td style="padding:6px 0;color:#e5e7eb;font-size:13px;font-weight:500;">${value}</td>
  </tr>`
}
