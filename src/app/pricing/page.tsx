import type { Metadata } from 'next'
import { PricingCalculator } from '@/components/PricingCalculator'
import { Ctas, DemoBtn, Faq, JsonLd, PageHead, WaBtn, breadcrumbLd, faqLd } from '@/components/Sections'
import { ADDONS, CUSTOM_RULE_PRICE, PLANS, PRICING_FAQS, SITE, inr } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Pricing: plans by headcount',
  description: 'Alvora pricing in rupees: plans from ₹1,999 per month for up to 25 employees, with add-ons for performance, payroll, recruitment and analytics.',
  alternates: { canonical: '/pricing' },
  openGraph: { url: '/pricing' },
}

const offersLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Alvora',
  brand: { '@type': 'Brand', name: SITE.name },
  offers: PLANS.map((p) => ({ '@type': 'Offer', name: `${p.name} (${p.from}–${p.to} employees)`, price: String(p.fee), priceCurrency: 'INR', url: `${SITE.url}/pricing` })),
}

export default function PricingPage() {
  return (
    <>
      <JsonLd data={offersLd} />
      <JsonLd data={faqLd(PRICING_FAQS)} />
      <JsonLd data={breadcrumbLd([['Home', '/'], ['Pricing', '/pricing']])} />
      <PageHead title="Simple pricing, based on your headcount" lede="Every plan includes core HR. Add the modules you need. Prices in rupees per month, before GST." crumb={[['Home', '/'], ['Pricing']]} />

      <section className="band" aria-label="Price calculator">
        <div className="wrap"><PricingCalculator /></div>
      </section>

      <section className="band soft" aria-labelledby="plans-h">
        <div className="wrap two">
          <div>
            <h2 id="plans-h">Plans</h2>
            <p className="lede">The plan follows your headcount. Every plan has the same core HR platform.</p>
            <div className="scroll" style={{ marginTop: 20 }}>
              <table className="ptable">
                <thead><tr><th>Plan</th><th>Employees</th><th>Per month</th></tr></thead>
                <tbody>
                  {PLANS.map((p) => <tr key={p.name}><td>{p.name}</td><td>{p.from}–{p.to.toLocaleString('en-IN')}</td><td>{inr(p.fee)}</td></tr>)}
                  <tr><td>Enterprise Custom</td><td>1,001+</td><td>Quote</td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <div>
            <h2>Add-ons</h2>
            <p className="lede">Per employee per month, on any plan.</p>
            <div className="scroll" style={{ marginTop: 20 }}>
              <table className="ptable">
                <thead><tr><th>Module</th><th>Price</th></tr></thead>
                <tbody>
                  {ADDONS.map((a) => <tr key={a.id}><td>{a.name}</td><td>{inr(a.pepm)}</td></tr>)}
                  <tr><td>Custom rule or workflow (one-time)</td><td>{inr(CUSTOM_RULE_PRICE)} each</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="pfaq-h">
        <div className="wrap faq">
          <div>
            <h2 id="pfaq-h">Pricing questions</h2>
            <Ctas><DemoBtn label="Get a quote" interest="Pricing quote" /><WaBtn text="Hi Alvora, I have a question about pricing:" /></Ctas>
          </div>
          <Faq items={PRICING_FAQS} />
        </div>
      </section>
    </>
  )
}
