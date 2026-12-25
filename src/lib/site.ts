// One source of truth for the facts the site states. Change a price or a number here, not in a page.

export const SITE = {
  name: 'Alvora',
  legalName: 'AllAboutHR',
  parentUrl: 'https://allabouthr.co/alvora/',
  parentHome: 'https://allabouthr.co/',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.alvoraa.co').replace(/\/$/, ''),
  tagline: 'Performance & HR software for Indian companies',
  description:
    'Performance and HR software for Indian companies of 50 to 1,000 people: goals, evidence-based appraisals, increments, attendance, leave and payroll.',
  whatsapp: '917696004555',
  phoneDisplay: '+91 76960 04555',
  phoneTel: '+917696004555',
  // AllAboutHR's own accounts (Alvora has none yet), checked 18 Dec 2026.
  // LinkedIn and Facebook are linked from allabouthr.co. Instagram and YouTube were confirmed by
  // the site owner on 18 Dec 2026. Add X here only once the real account is known.
  socials: [
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/allabouthumanresource' },
    { name: 'Facebook', href: 'https://www.facebook.com/allabouthumanresource' },
    { name: 'Instagram', href: 'https://www.instagram.com/allabouthr.co/' },
    { name: 'YouTube', href: 'https://www.youtube.com/@All_about_HR' },
    { name: 'Website', href: 'https://allabouthr.co/' },
  ] as { name: SocialName; href: string }[],
} as const

export type SocialName = 'LinkedIn' | 'Instagram' | 'Facebook' | 'X' | 'YouTube' | 'Website'

export const waLink = (text: string, to: string = SITE.whatsapp) =>
  `https://wa.me/${to}?text=${encodeURIComponent(text)}`

export const NAV = [
  { href: '/product', label: 'Product' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/security', label: 'Security' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
  { href: '/certification', label: 'Free certification' },
] as const

/** Who signs up for the free certification (certification page form). */
export const LEARNER_ROLES = ['HR professional', 'People manager', 'Founder or business owner', 'Student', 'Other'] as const

export const INTERESTS = [
  'Performance & appraisal',
  'Compensation & increments',
  'Attendance & leave',
  'Payroll',
  'Recruitment',
  'Custom rules',
  'Security review',
  'Pricing quote',
  'Free certification',
] as const
export type Interest = (typeof INTERESTS)[number]

export const contactHref = (interest?: Interest, msg?: string) => {
  const q = new URLSearchParams()
  if (interest) q.set('interest', interest)
  if (msg) q.set('msg', msg)
  const s = q.toString()
  return `/contact${s ? `?${s}` : ''}#enquiry`
}

// Plans and module prices: from the internal price list (hr-app pricing.py, seed 2026-09-06). Confirm before go-live.
export const PLANS = [
  { name: 'Starter', from: 1, to: 25, fee: 1999 },
  { name: 'Growth', from: 26, to: 50, fee: 2999 },
  { name: 'Business', from: 51, to: 100, fee: 4999 },
  { name: 'Professional', from: 101, to: 250, fee: 8999 },
  { name: 'Enterprise', from: 251, to: 500, fee: 14999 },
  { name: 'Enterprise Plus', from: 501, to: 1000, fee: 24999 },
] as const

export const ADDONS = [
  { id: 'perf', name: 'Performance management', note: 'Goals, evidence, appraisal, calibration', pepm: 25, on: true },
  { id: 'goals', name: 'OKR and goal management', note: 'Company to personal goal cascade', pepm: 20, on: true },
  { id: 'pay', name: 'Payroll and statutory', note: 'PF, ESI, PT, TDS', pepm: 25, on: false },
  { id: 'rec', name: 'Recruitment', note: 'Openings, pipeline, offers', pepm: 35, on: false },
  { id: 'ana', name: 'Advanced analytics', note: 'Dashboards across sites and teams', pepm: 20, on: false },
] as const

export const CUSTOM_RULE_PRICE = 2500

export const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN')

export type IconName =
  | 'user' | 'pin' | 'cal' | 'wallet' | 'goal' | 'flag' | 'rupee' | 'pay' | 'doc' | 'star'
  | 'scale' | 'mail' | 'x' | 'check' | 'shield' | 'lock' | 'list' | 'phone' | 'wa' | 'arrow' | 'link' | 'rss'

export const MODULES: {
  slug: string; icon: IconName; title: string; desc: string; plan: 'Included' | 'Add-on'; interest: Interest; cta: string; points: string[]
}[] = [
  { slug: 'employee-records', icon: 'user', title: 'Employee records', desc: 'One record per person: documents, history, reporting lines and confirmations.', plan: 'Included', interest: 'Attendance & leave', cta: 'See employee records', points: ['Documents with expiry reminders', 'Reporting lines and history', 'Confirmations and transfers'] },
  { slug: 'attendance', icon: 'pin', title: 'Attendance and shifts', desc: 'Mobile check-in with geo-fencing for each plant or branch, shifts and corrections.', plan: 'Included', interest: 'Attendance & leave', cta: 'See attendance in a demo', points: ['Geo-fence per plant or branch', 'Shifts, late marks and corrections', 'Works on low-cost Android phones'] },
  { slug: 'leave', icon: 'cal', title: 'Leave', desc: 'Leave policies per location, approvals on the phone, balances always correct.', plan: 'Included', interest: 'Attendance & leave', cta: 'See leave in a demo', points: ['Policies per location', 'Approvals on the phone', 'Balances and encashment'] },
  { slug: 'expenses', icon: 'wallet', title: 'Expenses', desc: 'Claims with receipts, approval chains and reimbursement status.', plan: 'Included', interest: 'Attendance & leave', cta: 'See expenses in a demo', points: ['Receipts from the phone camera', 'Multi-level approvals', 'Reimbursement status'] },
  { slug: 'performance', icon: 'goal', title: 'Performance and goals', desc: 'Cascaded goals, evidence, appraisal cycles and calibration.', plan: 'Add-on', interest: 'Performance & appraisal', cta: 'Book a performance demo', points: ['Goals cascade from company to person', 'Progress moves only on approved evidence', 'Appraisal and calibration with the record open'] },
  { slug: 'compensation', icon: 'rupee', title: 'Compensation', desc: 'Merit cycles, budgets, policy by rating band and letters.', plan: 'Add-on', interest: 'Compensation & increments', cta: 'See an increment cycle', points: ['Budget set before the cycle', 'Increment range per rating band', 'Letters from approved numbers'] },
  { slug: 'payroll', icon: 'pay', title: 'Payroll and statutory', desc: 'Monthly payroll with Indian statutory deductions.', plan: 'Add-on', interest: 'Payroll', cta: 'See payroll in a demo', points: ['PF, ESI, PT and TDS', 'Payslips in the employee portal', 'Approved increments flow in'] },
  { slug: 'recruitment', icon: 'doc', title: 'Recruitment', desc: 'Job openings, applicant pipeline and offer letters.', plan: 'Add-on', interest: 'Recruitment', cta: 'See recruitment in a demo', points: ['Openings and approvals', 'Applicant pipeline', 'Offer letters and joining'] },
  { slug: 'employee-portal', icon: 'star', title: 'Employee portal', desc: 'Every employee sees goals, leave, payslips and letters in English or Hindi.', plan: 'Included', interest: 'Attendance & leave', cta: 'Try the employee portal', points: ['English and Hindi', 'Goals, leave, payslips, letters', 'Phone first'] },
]

export const ROADMAP = ['Pulse surveys and eNPS', '360° feedback', 'Learning', 'WhatsApp HR bot', 'AI HR assistant']

export const FAQS: [string, string][] = [
  ['Is Alvora an HRMS?', 'It includes what an HRMS does: employee records, leave, attendance, expenses and an employee portal. What sets it apart is what comes after: performance, calibration and pay decisions that are backed by evidence and close into payroll.'],
  ['We are a 120-person manufacturing company. Is this too much for us?', 'No. Alvora is built for companies of 50 to 1,000 people, often with one HR person. Setup is done with you, and plant staff check in from their phones.'],
  ['How long does it take to go live?', 'Most teams run their first leave and attendance month within a few weeks. A first appraisal cycle is planned with you around your review calendar.'],
  ['Can employees use it in Hindi?', 'Yes. Employee screens work in English and Hindi.'],
  ['Do you replace our payroll?', 'You can use our payroll add-on, or keep your current payroll and receive approved salary changes from Alvora.'],
  ['Where is our data stored?', 'In data centres in India. Backups are encrypted. We share our sub-processor list on request.'],
  ['Can we move from spreadsheets or another tool?', 'Yes. We import your employee master, leave balances and goals from Excel or from your current system as part of onboarding.'],
]

export const PRICING_FAQS: [string, string][] = [
  ['Are prices before GST?', 'Yes. All prices are in rupees per month and exclude GST.'],
  ['What is included in every plan?', 'Employee records, attendance and shifts, leave, expenses, HR setup and the employee portal in English and Hindi.'],
  ['Is there a setup fee?', 'Standard onboarding has no setup fee. Custom rules and workflows built for your company are charged once, from ₹2,500 each.'],
  ['What about more than 1,000 employees?', 'We quote volume pricing. Talk to us with your headcount and locations.'],
]
