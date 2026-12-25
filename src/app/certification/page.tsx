import type { Metadata } from 'next'
import { EnquiryForm } from '@/components/EnquiryForm'
import { Icon } from '@/components/Icon'
import { JsonLd, PageHead, breadcrumbLd } from '@/components/Sections'
import { SITE } from '@/lib/site'

// Facts confirmed by the user (10 Dec 2026): AllAboutHR will launch a free certification.
// Not confirmed yet: launch date, syllabus, length, format. Keep this page to what is known.
export const metadata: Metadata = {
  title: 'Free HR certification from AllAboutHR',
  description: 'AllAboutHR, the team behind Alvora, is launching a free HR certification. Register now and we will tell you on WhatsApp when it opens.',
  alternates: { canonical: '/certification' },
  openGraph: { url: '/certification' },
}

const STEPS: [string, string][] = [
  ['Register your interest', 'Leave your name and WhatsApp number. It takes a minute.'],
  ['Hear first when it opens', 'We message you on WhatsApp with the start date and how to join.'],
  ['Learn and get certified', 'Complete the course and receive your certificate from AllAboutHR. Free.'],
]

const TOPICS = [
  'Running a fair, evidence-based appraisal',
  'Goals, KPIs and calibration',
  'Increments and pay that follow performance',
  'Attendance, leave and statutory basics in India',
  'Employee data and the DPDP Act',
]

export default function CertificationPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([['Home', '/'], ['Free certification', '/certification']])} />
      <PageHead
        title="Free HR certification from AllAboutHR"
        lede="Practical HR skills for Indian workplaces. Free to join. Launching soon."
        crumb={[['Home', '/'], ['Free certification']]}
      >
        <div className="ctas"><a className="btn b1" href="#register">Register for free</a></div>
      </PageHead>

      <section className="band" aria-labelledby="how-h">
        <div className="wrap">
          <h2 id="how-h">How it works</h2>
          <ol className="cert-steps">
            {STEPS.map(([h, p], i) => (
              <li key={h}><span className="cert-n" aria-hidden="true">{i + 1}</span><h3>{h}</h3><p>{p}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band soft" aria-labelledby="topics-h">
        <div className="wrap two">
          <div>
            <h2 id="topics-h">What we plan to cover</h2>
            <p className="lede">The final syllabus will be shared at launch.</p>
          </div>
          <ul className="ticks">
            {TOPICS.map((t) => <li key={t}><Icon name="check" size={20} stroke={2.6} /><span>{t}</span></li>)}
          </ul>
        </div>
      </section>

      <section className="band demo" id="register" aria-labelledby="reg-h">
        <div className="wrap">
          <div>
            <h2 id="reg-h">Register for the free certification</h2>
            <p className="lede">For HR professionals, people managers, founders and students.</p>
            <ul className="chips" style={{ flexDirection: 'column', gap: 10 }}>
              {['Free to join', 'Certificate from AllAboutHR', `Updates on WhatsApp from ${SITE.phoneDisplay}`].map((c) => <li key={c}><Icon name="check" size={18} stroke={2.4} />{c}</li>)}
            </ul>
          </div>
          <EnquiryForm page="Certification" certification />
        </div>
      </section>
    </>
  )
}
