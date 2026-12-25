import type { Metadata } from 'next'
import { Ctas, DemoBtn, JsonLd, PageHead, Refusals, SecurityCards, WaBtn, breadcrumbLd } from '@/components/Sections'

export const metadata: Metadata = {
  title: 'Security and data protection',
  description: 'How Alvora protects employee data: hosting in India, role-based access checked on the server, a full audit trail, encrypted backups and DPDP-aware practices.',
  alternates: { canonical: '/security' },
  openGraph: { url: '/security' },
}

const PRACTICES: [string, string][] = [
  ['Access control', 'Every request is checked on the server against the person’s role and scope: employee, manager, HR or admin. A screen hiding a button is never the only control.'],
  ['Audit trail', 'Ratings, approvals, salary changes and letters record who did what and when.'],
  ['Encryption', 'Traffic is encrypted in transit with TLS. Backups are encrypted.'],
  ['Backups', 'Daily encrypted backups of your data.'],
  ['Data minimisation', 'We collect what HR processes need and nothing else. Optional fields stay optional.'],
  ['Your data, your exit', 'You can ask for an export of your data, and for its deletion when you leave.'],
]

export default function SecurityPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([['Home', '/'], ['Security', '/security']])} />
      <PageHead title="Your employee data, handled carefully" lede="We tell you exactly where your data is and what we hold. We don’t claim certificates we don’t have yet." crumb={[['Home', '/'], ['Security']]}>
        <Ctas><DemoBtn label="Ask for our security pack" interest="Security review" /><WaBtn label="WhatsApp our team" text="Hi Alvora, please share your security and data protection details." /></Ctas>
      </PageHead>
      <section className="band"><div className="wrap"><SecurityCards /></div></section>
      <section className="band soft" aria-labelledby="pr-h">
        <div className="wrap">
          <h2 id="pr-h">How we work</h2>
          <div className="mods">
            {PRACTICES.map(([h, p]) => <div className="mod" key={h}><h3>{h}</h3><p>{p}</p></div>)}
          </div>
        </div>
      </section>
      <section className="band" aria-labelledby="no-h">
        <div className="wrap">
          <h2 id="no-h">What Alvora will never do</h2>
          <Refusals />
        </div>
      </section>
      <section className="band soft" aria-labelledby="dpdp-h">
        <div className="wrap two">
          <div>
            <h2 id="dpdp-h">DPDP Act and your obligations</h2>
            <p className="lede">Under the Digital Personal Data Protection Act, 2023, your company decides why employee data is processed, and Alvora processes it on your behalf. We give you the controls to meet your notice, access and retention duties.</p>
          </div>
          <div className="box">
            <h3>Security review?</h3>
            <p>We answer security questionnaires and share our sub-processor list and data processing terms on request.</p>
            <DemoBtn label="Request the security pack" interest="Security review" />
          </div>
        </div>
      </section>
    </>
  )
}
