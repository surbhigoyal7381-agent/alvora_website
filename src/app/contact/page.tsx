import type { Metadata } from 'next'
import { EnquiryForm } from '@/components/EnquiryForm'
import { Icon } from '@/components/Icon'
import { JsonLd, PageHead, breadcrumbLd } from '@/components/Sections'
import { INTERESTS, SITE, waLink, type Interest } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Book a demo or contact us',
  description: 'Book a 30-minute Alvora demo or ask a question. We reply on WhatsApp within one working day. Call or WhatsApp +91 76960 04555.',
  alternates: { canonical: '/contact' },
  openGraph: { url: '/contact' },
}

export default async function ContactPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams
  const raw = typeof sp.interest === 'string' ? sp.interest : undefined
  const interest = INTERESTS.includes(raw as Interest) ? (raw as Interest) : undefined
  const msg = typeof sp.msg === 'string' ? sp.msg.slice(0, 600) : ''

  return (
    <>
      <JsonLd data={breadcrumbLd([['Home', '/'], ['Contact', '/contact']])} />
      <PageHead title="Book a demo or ask us anything" lede="Tell us a little about your company. We reply on WhatsApp within one working day, in English or Hindi." crumb={[['Home', '/'], ['Contact']]} />
      <section className="band demo" id="enquiry" aria-labelledby="enq-h">
        <div className="wrap">
          <div>
            <h2 id="enq-h">See your own appraisal cycle in Alvora</h2>
            <p className="lede">In 30 minutes we set up a sample cycle with your goals and show you how a rating travels from evidence to payroll. No slides.</p>
            <ul className="chips" style={{ flexDirection: 'column', gap: 12 }}>
              <li><Icon name="wa" size={18} />WhatsApp: <a href={waLink('Hi Alvora, I would like to know more.')} target="_blank" rel="noopener" style={{ color: '#fff', fontWeight: 600 }}>{SITE.phoneDisplay}</a></li>
              <li><Icon name="phone" size={18} />Call: <a href={`tel:${SITE.phoneTel}`} style={{ color: '#fff', fontWeight: 600 }}>{SITE.phoneDisplay}</a></li>
              <li><Icon name="check" size={18} stroke={2.4} />No credit card, no commitment</li>
            </ul>
          </div>
          <EnquiryForm interest={interest} message={msg} page="Contact" />
        </div>
      </section>
    </>
  )
}
