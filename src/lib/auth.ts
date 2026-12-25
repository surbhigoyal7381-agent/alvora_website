import { createHmac, timingSafeEqual } from 'crypto'
import { cookies } from 'next/headers'

// Minimal staff login for the blog admin: one password from ADMIN_PASSWORD, and a signed,
// httpOnly session cookie. Replace with per-person accounts and roles before several people use it.

const COOKIE = 'alv_admin'
const MAX_AGE = 60 * 60 * 8 // 8 hours

const secret = () => process.env.ADMIN_SESSION_SECRET || ''
export const adminConfigured = () => Boolean(process.env.ADMIN_PASSWORD && secret().length >= 32)

const sign = (v: string) => createHmac('sha256', secret()).update(v).digest('hex')

const safeEqual = (a: string, b: string) => {
  const x = Buffer.from(a)
  const y = Buffer.from(b)
  return x.length === y.length && timingSafeEqual(x, y)
}

export function passwordMatches(input: string) {
  const pw = process.env.ADMIN_PASSWORD || ''
  if (!pw) return false
  // Compare HMACs so the comparison is constant-time regardless of length.
  return safeEqual(sign('pw:' + input), sign('pw:' + pw))
}

export async function startSession() {
  const exp = String(Date.now() + MAX_AGE * 1000)
  const jar = await cookies()
  jar.set(COOKIE, `${exp}.${sign(exp)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/admin',
    maxAge: MAX_AGE,
  })
}

export async function endSession() {
  const jar = await cookies()
  jar.delete({ name: COOKIE, path: '/admin' })
}

export async function isAdmin() {
  if (!adminConfigured()) return false
  const v = (await cookies()).get(COOKIE)?.value
  if (!v) return false
  const [exp, sig] = v.split('.')
  if (!exp || !sig || !safeEqual(sig, sign(exp))) return false
  return Number(exp) > Date.now()
}
