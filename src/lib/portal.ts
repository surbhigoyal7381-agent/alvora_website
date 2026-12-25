import type { ImageEntry } from './images'
import type { IconName, Interest } from './site'

// Screens from the Alvora employee portal, shown on the home page, the closed loop and the
// /product/<slug> pages. They are screenshots of a dev portal that holds TEST data only: the
// people, companies, salaries and counts are made up. Confirmed by the site owner on 19 Dec 2026.
// The portal's web address is deliberately not shown anywhere on the site.

const shot = (file: string, alt: string, width: number, height: number): ImageEntry => ({ src: `/images/portal/${file}.webp`, alt, width, height })

export const PORTAL_SHOTS = {
  home: shot('home', 'Alvora employee portal home screen with check-in, pending approvals and notices', 1885, 852),
  goals: shot('goals', 'Goals and performance screen with objectives and KPIs cascading from company to person', 1899, 844),
  appraisal: shot('appraisal', 'My performance review screen with review stages, KPIs, comments and self-ratings', 1912, 839),
  calibrationGrid: shot('calibration-grid', 'Calibration nine-box grid of performance against potential, with review status counts', 1612, 681),
  calibrationSpread: shot('calibration-spread', 'Rating distribution charts for overall performance and potential', 1582, 590),
  payroll: shot('payroll', 'Payslip with take-home pay, earnings, deductions and the year so far', 585, 875),
  insights: shot('insights', 'HR dashboard with active employees, new joiners, pending approvals and department distribution', 1606, 840),
} satisfies Record<string, ImageEntry>

export type PortalFeature = {
  slug: 'goals' | 'evidence' | 'appraisal' | 'calibration' | 'payroll'
  title: string
  icon: IconName
  /** One short line for the Product menu. */
  short: string
  h1: string
  lede: string
  description: string
  shots: { image: ImageEntry; caption: string }[]
  see: [string, string][]
  gains: string[]
  interest: Interest
}

/** The five portal pages, in the order of the closed loop. */
export const PORTAL_FEATURES: PortalFeature[] = [
  {
    slug: 'goals',
    short: 'Objectives and KPIs, company to person',
    title: 'Goals',
    icon: 'flag',
    h1: 'Goals that cascade from the business to every person',
    lede: 'Company objectives break down into store, team and personal objectives and KPIs, each with a target, a weight and a period.',
    description: 'See the Alvora goals screen: objectives and KPIs that cascade from company to person, with targets, weights, progress and overdue flags.',
    shots: [{ image: PORTAL_SHOTS.goals, caption: 'Goals and performance: one objective with its KPIs, shown with the parent objectives above it.' }],
    see: [
      ['Objectives and KPIs in one tree', 'A store objective sits under the company objective, and each person’s KPIs sit under theirs, so everyone sees how their work adds up.'],
      ['Target, weight and period on every line', 'Each KPI shows who owns it, its target and unit, its weight and the dates it covers.'],
      ['Progress you can trust', 'The bar and percentage move from approved check-ins, not from a number typed from memory.'],
      ['Overdue and value tags', 'Overdue items are flagged in red. Tags such as Customer Delight link a goal to your company values.'],
      ['Tree or list, filtered your way', 'Switch between the tree and a list, search, filter by cycle, and expand or collapse the tree.'],
      ['Tabs for every role', 'Overview, objectives and KPIs, reviews, team, HR setup, calibration and distribution, each for the people who need it.'],
    ],
    gains: ['Everyone sees how their goals link to the business', 'Weights and targets agreed before the cycle starts', 'HR sees overdue goals early, not in March'],
    interest: 'Performance & appraisal',
  },
  {
    slug: 'evidence',
    short: 'Check-ins approved by the manager',
    title: 'Evidence',
    icon: 'doc',
    h1: 'Progress moves only when evidence is approved',
    lede: 'Employees record check-ins against their KPIs as they go. The manager approves them, and only then does progress move.',
    description: 'How Alvora builds every rating on approved evidence: check-ins against KPIs, manager approval, and progress that only moves on approved records.',
    shots: [{ image: PORTAL_SHOTS.goals, caption: 'Each KPI’s progress comes from its approved check-ins. Open “All my check-ins” to see the records behind it.' }],
    see: [
      ['Check-ins against each KPI', 'A check-in records what was achieved, with the file, number or note that proves it.'],
      ['Manager approval', 'The manager approves the check-in or asks for more. Nothing counts until it is approved.'],
      ['Progress from approved records only', 'The progress bar and percentage on each KPI move only when a check-in is approved.'],
      ['Check-in dates on the home screen', 'The home screen shows each person when their next goal check-in is due.'],
      ['Flags when a manager is missing', 'If someone has no manager on record, their check-ins wait for HR, and HR sees that straight away.'],
      ['The same record at appraisal time', 'At review time, the numbers come from approved progress and evidence dated inside the review period.'],
    ],
    gains: ['Ratings backed by records, not memory', 'Fewer disputes about “why did I get a 3”', 'A record HR can show if a rating is questioned'],
    interest: 'Performance & appraisal',
  },
  {
    slug: 'appraisal',
    short: 'Self, manager and HR review stages',
    title: 'Appraisal',
    icon: 'star',
    h1: 'Appraisals written with the record open',
    lede: 'Each person reviews their own KPIs with the approved numbers on screen, then the review moves to the manager and HR, stage by stage.',
    description: 'See the Alvora appraisal screen: review stages from self-review to HR, KPI-by-KPI comments and 1 to 5 self-ratings, backed by approved progress.',
    shots: [{ image: PORTAL_SHOTS.appraisal, caption: 'My performance review: the stages along the top, the sections on the left, and each KPI with its comment and self-rating.' }],
    see: [
      ['Clear review stages', 'Not started, employee review, manager review, employee final review, HR review and completed, so everyone knows where the review stands.'],
      ['Sections in a set order', 'Past objectives and KPIs, future objectives and KPIs, feedback for the reporting manager, then summary and submit.'],
      ['Comment and rating per KPI', 'Each KPI has its own comment box and a self-rating from 1 to 5.'],
      ['Numbers from the record', 'Progress figures come from approved progress and evidence dated inside the review period.'],
      ['Tree or list view', 'See KPIs under their objectives, or as one list.'],
      ['Objectives and KPIs kept up to date', 'Add or remove objectives and KPIs from the review when plans change.'],
    ],
    gains: ['Self-review and manager review side by side', 'No more ratings from memory of the last month', 'Every stage done on time, with HR able to see who is late'],
    interest: 'Performance & appraisal',
  },
  {
    slug: 'calibration',
    short: 'Nine-box grid and rating spread',
    title: 'Calibration',
    icon: 'scale',
    h1: 'Calibration with the whole picture on one screen',
    lede: 'Leaders see where every review stands, how ratings are spread, and who sits where on performance and potential, before letters go out.',
    description: 'See Alvora calibration: review status counts, a nine-box grid of performance against potential, and rating distribution charts.',
    shots: [
      { image: PORTAL_SHOTS.calibrationGrid, caption: 'The nine-box grid: performance against potential, with a count of reviews at each stage above it.' },
      { image: PORTAL_SHOTS.calibrationSpread, caption: 'Rating distribution: how overall performance and potential ratings are spread, with the average and median.' },
    ],
    see: [
      ['Where every review stands', 'Counts for total, not started, self-review, with manager, feedback shared, HR review and completed.'],
      ['The nine-box grid', 'Performance against potential in nine named boxes, from Risk to Star, so talent conversations start from the same picture.'],
      ['Spread of ratings', 'Bar charts for overall performance and potential, with the share in each band.'],
      ['Averages worked out exactly', 'Averages and the median come from the exact ratings. Each rating is drawn on its nearest band.'],
      ['Your own rating scale', 'Charts follow the rating scale your company uses, such as a 5-point scale.'],
      ['No forced bell curve', 'You see the spread. Whether to change it is your decision, and every change keeps its reason.'],
    ],
    gains: ['Strict and lenient managers evened out', 'Talent and succession talks backed by data', 'Outliers fixed before increment letters go out'],
    interest: 'Performance & appraisal',
  },
  {
    slug: 'payroll',
    short: 'Payslips with every line shown',
    title: 'Payroll',
    icon: 'pay',
    h1: 'Payslips every employee can read on their phone',
    lede: 'Approved pay changes flow into payroll. Each person sees their payslip, with every earning and deduction, and can download it.',
    description: 'See the Alvora payslip: take-home pay, working and paid days, earnings, deductions such as PF, the year so far, and a PDF download.',
    shots: [{ image: PORTAL_SHOTS.payroll, caption: 'My finances: one month’s payslip, from take-home pay down to the year so far.' }],
    see: [
      ['Take-home pay first', 'The amount that reaches the bank is shown at the top, with the exact figure from the payslip below it.'],
      ['Working and paid days', 'The days worked and the days paid for the month, side by side.'],
      ['Every earning, line by line', 'Basic, house rent allowance, conveyance, special allowance and the total.'],
      ['Deductions shown clearly', 'Provident Fund and other deductions, with their total.'],
      ['The financial year so far', 'Take-home and earnings before deductions for the year to date.'],
      ['Download as PDF', 'One tap to download the payslip, for a loan, a visa or the employee’s own records.'],
    ],
    gains: ['Fewer “please send my payslip” requests to HR', 'Increments flow from the approved decision to payroll', 'Statutory deductions shown the same way every month'],
    interest: 'Payroll',
  },
]

export const portalFeature = (slug: string) => PORTAL_FEATURES.find((f) => f.slug === slug)
