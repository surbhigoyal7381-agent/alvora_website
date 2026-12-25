// Every picture on the site, in one list. To change a picture, replace the file in
// public/images (same name), or point `src` at a new file. Keep `alt` true to the picture.
// The current files are drawn illustrations, standing in until real photos are ready.

export type ImageEntry = { src: string; alt: string; width: number; height: number }

const img = (src: string, alt: string, width: number, height: number): ImageEntry => ({ src, alt, width, height })

export const IMAGES = {
  hostedInIndia: img('/images/hosted-in-india.svg', 'Servers with an India location pin and a security shield', 420, 320),
  // Persona photos: stock photos from Pexels (free licence, commercial use allowed, no credit required).
  // These are models, not Alvora customers. Sources, 18 Dec 2026:
  // HR head  https://www.pexels.com/photo/indian-woman-in-an-office-18890945/
  // Founder  https://www.pexels.com/photo/confident-business-professional-in-office-setting-31851560/
  // CFO      https://www.pexels.com/photo/woman-inside-her-office-7580948/
  personHrHead: img('/images/person-hr-head.webp', 'An HR professional in an office', 800, 520),
  personFounder: img('/images/person-founder.webp', 'A business owner in a suit in an office', 800, 520),
  personCfo: img('/images/person-cfo.webp', 'A finance head at her desk', 800, 520),
} satisfies Record<string, ImageEntry>

/** Picture for each module card, keyed by the module slug in site.ts. */
export const MODULE_IMAGES: Record<string, ImageEntry> = {
  'employee-records': img('/images/modules/employee-records.svg', 'An employee record card', 320, 160),
  attendance: img('/images/modules/attendance.svg', 'Phone check-in screen inside a geo-fenced plant area', 320, 160),
  leave: img('/images/modules/leave.svg', 'Leave calendar with three approved days', 320, 160),
  expenses: img('/images/modules/expenses.svg', 'An approved travel expense receipt', 320, 160),
  performance: img('/images/modules/performance.svg', 'A goal with progress from approved evidence', 320, 160),
  compensation: img('/images/modules/compensation.svg', 'Increment chart showing a 9% rise', 320, 160),
  payroll: img('/images/modules/payroll.svg', 'A payslip with statutory deductions', 320, 160),
  recruitment: img('/images/modules/recruitment.svg', 'Applicant pipeline from applied to offer', 320, 160),
  'employee-portal': img('/images/modules/employee-portal.svg', 'Employee portal on a phone, in English and Hindi', 320, 160),
}

/** AllAboutHR's clients, as listed on allabouthr.co (homepage "Trusted by" and /clients/), 10 Dec 2026.
 *  Logos copied from that site. These are clients of AllAboutHR; the site does not say they use Alvora. */
export const CLIENT_LOGOS: ImageEntry[] = [
  ['eastman', 'Eastman'],
  ['suncross-bikes', 'Suncross Bikes'],
  ['jcbl', 'JCBL'],
  ['nahar-group-of-companies', 'Nahar Group of Companies'],
  ['its', 'ITS'],
  ['amit-engineers', 'Amit Engineers'],
  ['tricolor-initiatives', 'TriColor Initiatives'],
  ['unimarck', 'Unimarck'],
  ['shoolini-university', 'Shoolini University'],
  ['rayat-bahra-university', 'Rayat Bahra University'],
].map(([file, name]) => img(`/images/clients/${file}.webp`, name, 260, 96))

/** Industry scene pictures for the home page. Drawings with no people in them. */
export const INDUSTRY_IMAGES = {
  manufacturing: img('/images/industries/factory.svg', 'Illustration of a factory with a chimney', 600, 800),
  education: img('/images/industries/college.svg', 'Illustration of a college building', 600, 800),
  engineering: img('/images/industries/engineering.svg', 'Illustration of a building site with a crane', 600, 800),
  retail: img('/images/industries/retail.svg', 'Illustration of a shop front', 600, 800),
} satisfies Record<string, ImageEntry>
