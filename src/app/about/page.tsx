import type { Metadata } from 'next'
import { Ctas, DemoBtn, JsonLd, PageHead, WaBtn, breadcrumbLd } from '@/components/Sections'
import { SITE, waLink } from '@/lib/site'

export const metadata: Metadata = {
  title: 'About us',
  description: 'Alvora is built by AllAboutHR, an HR services business since 2019, for Indian companies of 50 to 1,000 people that want fair, evidence-based performance and pay decisions.',
  alternates: { canonical: '/about' },
  openGraph: { url: '/about' },
}

const VALUES: [string, string][] = [
  ['Evidence over opinion', 'A rating should be explainable to the person who receives it. We build for that first.'],
  ['People decide', 'Software shows the record. A named, accountable person makes every decision about another person.'],
  ['Built for one-person HR teams', 'Most of our customers have one or two people in HR. Every screen has to save them time.'],
]

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([['Home', '/'], ['About', '/about']])} />
      <PageHead title="We help growing companies make fair decisions about people" lede="Alvora is built by AllAboutHR, an HR services business since April 2019. We saw the same problem in company after company: appraisals run on memory, increments decided in spreadsheets, and nobody able to explain why." crumb={[['Home', '/'], ['About']]}>
        <Ctas><DemoBtn label="See Alvora in a demo" /><WaBtn label="Say hello on WhatsApp" text="Hi Alvora team!" /></Ctas>
      </PageHead>

      <section className="band" aria-labelledby="why-h">
        <div className="wrap two">
          <div>
            <h2 id="why-h">Why we built it</h2>
            <p className="lede">Large companies buy enterprise suites. Small and mid-sized Indian companies, especially in manufacturing, distribution and trading, are left with spreadsheets and WhatsApp. We built Alvora for them: simple enough for one HR person, rigorous enough that every rating and increment can be defended.</p>
          </div>
          <div className="vals" style={{ gridTemplateColumns: 'minmax(0,1fr)', marginTop: 0 }}>
            {VALUES.map(([h, p]) => <div className="mod" key={h}><h3>{h}</h3><p>{p}</p></div>)}
          </div>
        </div>
      </section>

      <section className="band soft" id="careers" aria-labelledby="car-h">
        <div className="wrap two">
          <div>
            <h2 id="car-h">Careers</h2>
            <p className="lede">We are a small team. If you care about HR, good software and Indian businesses, we would like to hear from you.</p>
          </div>
          <div className="box">
            <h3>Send us your profile</h3>
            <p>Tell us what you do and what you would like to work on.</p>
            <a className="btn wa" href={waLink('Hi Alvora, I would like to work with you. About me:')} target="_blank" rel="noopener">Message us on WhatsApp</a>
            <p style={{ marginTop: 12, marginBottom: 0 }}>Or call {SITE.phoneDisplay}.</p>
          </div>
        </div>
      </section>
    </>
  )
}
