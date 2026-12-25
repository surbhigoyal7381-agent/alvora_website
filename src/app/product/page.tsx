import type { Metadata } from 'next'
import { LoopExplorer } from '@/components/LoopExplorer'
import { CalibrationBoard, Ctas, DemoBtn, JsonLd, ModulesGrid, PageHead, Roadmap, WaBtn, breadcrumbLd } from '@/components/Sections'
import Link from 'next/link'
import { PortalCards, PortalShot } from '@/components/Portal'
import { PORTAL_SHOTS } from '@/lib/portal'

export const metadata: Metadata = {
  title: 'Product: performance, pay, attendance and payroll',
  description: 'Every Alvora feature: cascaded goals, evidence-based appraisals, calibration, increments, letters, geo-fenced attendance, leave, expenses, payroll and recruitment.',
  alternates: { canonical: '/product' },
  openGraph: { url: '/product' },
}

export default function ProductPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([['Home', '/'], ['Product', '/product']])} />
      <PageHead title="One platform for your people, from first goal to payslip" lede="Core HR in every plan. Performance, pay, payroll and recruitment as add-ons you switch on when you are ready." crumb={[['Home', '/'], ['Product']]}>
        <Ctas><DemoBtn label="Book a product demo" /><Link className="btn b2" href="/pricing" style={{ color: 'var(--ph)' }}>See pricing</Link></Ctas>
      </PageHead>

      <section className="band" id="loop" aria-labelledby="loop-h">
        <div className="wrap">
          <h2 id="loop-h">The closed loop</h2>
          <p className="lede">Seven steps that most companies run across spreadsheets, email and WhatsApp. In Alvora they run in one place, with the record kept at every step.</p>
          <LoopExplorer />
          <Ctas><DemoBtn label="See the loop with your own goals" interest="Performance & appraisal" /><WaBtn text="Hi Alvora, I would like to see the goal-to-payroll loop in a demo." /></Ctas>
        </div>
      </section>

      <section className="band soft" id="screens" aria-labelledby="screens-h">
        <div className="wrap">
          <h2 id="screens-h">Inside the Alvora portal</h2>
          <p className="lede">Open any step to see its real screen and what each part does.</p>
          <PortalCards />
          <div className="pinsights">
            <div>
              <h3>The HR dashboard</h3>
              <p>Active employees, new joiners, pending approvals, confirmations due and leave use, with headcount by department, gender ratio and designation mix.</p>
            </div>
            <PortalShot image={PORTAL_SHOTS.insights} caption="HR dashboard, shown with test data." sizes="(max-width: 980px) 100vw, 760px" />
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="mods-h">
        <div className="wrap">
          <h2 id="mods-h">All features</h2>
          <p className="lede">Each card has its own demo: we show you that part with your rules.</p>
          <ModulesGrid detailed />
          <Roadmap />
        </div>
      </section>

      <section className="band soft" aria-labelledby="cal-h">
        <div className="wrap cal">
          <div>
            <h2 id="cal-h">Calibration that leaders trust</h2>
            <p className="lede">Ratings shown with the evidence count behind each one. Thin-evidence ratings flagged. Every change keeps who, when and why.</p>
            <Ctas><DemoBtn label="Book a calibration demo" interest="Performance & appraisal" /></Ctas>
          </div>
          <CalibrationBoard />
        </div>
      </section>

      <section className="band" aria-labelledby="custom-h">
        <div className="wrap two">
          <div>
            <h2 id="custom-h">Rules made for your company</h2>
            <p className="lede">Every plant and branch has its own way of working. We build your attendance and late-mark rules, approval chains, letters and MIS reports, and test them with you.</p>
          </div>
          <div>
            <ul className="ticks">
              {['Plant-specific shifts, late marks and overtime', 'Multi-level approvals by department or amount', 'Letters in your format and signature', 'Custom MIS reports for owners'].map((t) => <li key={t}><span style={{ color: 'var(--t)' }}>✓</span><span>{t}</span></li>)}
            </ul>
            <Ctas><DemoBtn label="Discuss custom rules" interest="Custom rules" /></Ctas>
          </div>
        </div>
      </section>
    </>
  )
}
