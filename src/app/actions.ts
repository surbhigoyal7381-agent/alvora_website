'use server'

import { headers } from 'next/headers'
import { z } from 'zod'
import { INTERESTS, LEARNER_ROLES, waLink } from '@/lib/site'
import { sendEnquiryToSales } from '@/lib/whatsapp'

export type EnquiryState =
  | { ok: false; error?: string; fields?: Record<string, string> }
  | { ok: true; text: string; link: string; delivered: 'sent' | 'skipped' | 'failed' }

const Enquiry = z.object({
  name: z.string().trim().min(2, 'Please add your name.').max(80),
  phone: z
    .string()
    .transform((s) => { const d = s.replace(/[\s()-]/g, ''); return d.length > 10 ? d.replace(/^(\+?91|0)/, '') : d })
    .pipe(z.string().regex(/^[6-9]\d{9}$/, 'Please enter a 10-digit Indian mobile number.')),
  company: z.string().trim().min(2, 'Please add your company or college.').max(120),
  email: z.union([z.literal(''), z.string().trim().email('Please check the email address.').max(120)]),
  // Empty for certification sign-ups, which ask for a role instead of company size.
  size: z.union([z.literal(''), z.enum(['Under 50', '50–100', '101–250', '251–500', '501–1,000', 'Over 1,000'])]),
  role: z.union([z.literal(''), z.enum(LEARNER_ROLES)]),
  city: z.string().trim().max(60),
  interests: z.array(z.enum(INTERESTS)).max(INTERESTS.length),
  message: z.string().trim().max(600),
  consent: z.literal('on', { error: 'Please tick the box so we can contact you.' }),
  page: z.string().max(120),
})

// Simple in-memory rate limit: 5 enquiries per 10 minutes per IP. Good enough for one server;
// use a shared store (e.g. Redis) if the site runs on several instances.
const hits = new Map<string, number[]>()
const WINDOW = 10 * 60 * 1000
function limited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW)
  if (recent.length >= 5) return true
  recent.push(now)
  hits.set(ip, recent)
  // Keep the map small by dropping connections with nothing recent, instead of wiping everyone's count.
  if (hits.size > 5000) for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW)) hits.delete(k)
  return false
}

export async function submitEnquiry(_prev: EnquiryState, form: FormData): Promise<EnquiryState> {
  // Honeypot: a hidden field that people never see. Browser autofill can still fill it, so it never
  // blocks the visitor: a filled trap only stops the automatic WhatsApp send (the one thing a bot
  // could abuse). The visitor still gets their WhatsApp link and can send it themselves.
  const trapped = String(form.get('alv_trap') || '').length > 0

  const parsed = Enquiry.safeParse({
    name: form.get('name') ?? '',
    phone: form.get('phone') ?? '',
    company: form.get('company') ?? '',
    email: form.get('email') ?? '',
    size: form.get('size') ?? '',
    role: form.get('role') ?? '',
    city: form.get('city') ?? '',
    interests: form.getAll('interests'),
    message: form.get('message') ?? '',
    consent: form.get('consent') ?? '',
    page: form.get('page') ?? '',
  })
  if (!parsed.success) {
    const first = parsed.error.issues[0]
    return { ok: false, error: first?.message || 'Please check the form.' }
  }
  const ip = (await headers()).get('x-forwarded-for')?.split(',')[0]?.trim() || 'local'
  if (limited(ip)) return { ok: false, error: 'Too many enquiries from this connection. Please message us on WhatsApp directly.' }
  const e = parsed.data
  const text = [
    e.interests.includes('Free certification') ? '*Free certification sign-up from the Alvora website*' : '*New enquiry from the Alvora website*',
    `Name: ${e.name}`,
    `Mobile: +91 ${e.phone}`,
    e.email && `Email: ${e.email}`,
    `Company: ${e.company}`,
    e.size && `Employees: ${e.size}`,
    e.role && `Role: ${e.role}`,
    e.city && `City: ${e.city}`,
    `Interested in: ${e.interests.join(', ') || 'Not specified'}`,
    e.message && `Message: ${e.message}`,
    e.page && `Page: ${e.page}`,
  ]
    .filter(Boolean)
    .join('\n')

  if (trapped) console.warn('Enquiry: spam trap filled, automatic send skipped')
  const delivered = trapped ? 'skipped' : await sendEnquiryToSales(text)
  return { ok: true, text, link: waLink(text), delivered }
}
