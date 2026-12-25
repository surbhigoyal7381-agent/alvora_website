import Link from 'next/link'
import { Icon } from '@/components/Icon'
import { LoopExplorer } from '@/components/LoopExplorer'
import { PricingCalculator } from '@/components/PricingCalculator'
import { EnquiryForm } from '@/components/EnquiryForm'
import { ModuleTabs } from '@/components/ModuleTabs'
import { CalibrationBoard, ClientLogos, Ctas, DemoBtn, EvidenceCard, Eyebrow, Faq, Industries, JsonLd, LatestPosts, ModulesGrid, PainCards, Personas, StartSteps, TeamSizes, TrustPoints, WaBtn, WhyAlvora, faqLd } from '@/components/Sections'
import { PortalShot } from '@/components/Portal'
import { PORTAL_SHOTS } from '@/lib/portal'
import { ADDONS, PLANS, contactHref, inr } from '@/lib/site'

// Visual refresh, 10 Dec 2026: light theme, pictures, one line under each heading and
// one button per section. Longer detail sits behind "Read more" or on the inner pages.
// The home page shows the newest blog posts, so it refreshes like the blog does.
export const revalidate = 300

export default function Home() {
  return (
    <>
      <JsonLd data={faqLd()} />
      <section className="hero band" aria-labelledby="h1">
        <div className="wrap">
          <div>
            <Eyebrow>Performance to payroll, in one loop</Eyebrow>
            <h1 id="h1">Performance reviews your people can trust. <em>Every rating backed by evidence.</em></h1>
            <p className="lede">Goals, evidence, appraisals and increments in one loop, for Indian companies of 50 to 1,000 people.</p>
            <div className="ctas">
              <Link className="btn b1" href={contactHref()}>Book a 30-minute demo</Link>
              <Link className="btn b2 bout" href="/product">Explore the product</Link>
            </div>
            <p className="price">Core HR from <b>{inr(PLANS[0].fee)}/month</b> for up to {PLANS[0].to} employees. Performance from {inr(ADDONS.find((a) => a.id === 'perf')?.pepm ?? 25)} per employee a month. <Link href="/pricing">See pricing</Link></p>
            <ul className="chips">
              {['English and Hindi screens', 'Geo-fenced attendance', 'Built with DPDP in mind'].map((c) => <li key={c}><Icon name="check" size={18} stroke={2.4} />{c}</li>)}
            </ul>
          </div>
          <EvidenceCard />
        </div>
      </section>

      <ClientLogos />

      <section className="band" aria-labelledby="pain-h">
        <div className="wrap">
          <div className="pains">
            <div>
              <Eyebrow>HR challenges</Eyebrow>
              <h2 id="pain-h">Appraisal season shouldn&apos;t run on memory and spreadsheets</h2>
              <p className="lede">Reviews in Excel, email and WhatsApp? These will sound familiar.</p>
              <Ctas><DemoBtn label="Fix my appraisal process" interest="Performance & appraisal" /></Ctas>
            </div>
            <PortalShot image={PORTAL_SHOTS.appraisal} caption="In Alvora, each review shows the approved numbers, so nobody rates from memory." sizes="(max-width: 980px) 100vw, 720px" />
          </div>
          <PainCards
            items={[
              ['"Why did I get a 3?"', 'Ratings nobody can explain', 'Managers rate from what they remember of the last month. Employees see a number with no reason behind it.'],
              ['"Please update your goals"', 'HR chases, managers delay', 'Goals are typed in once in April and updated in a rush in March. HR spends weeks sending reminders.'],
              ['"Send me the final sheet"', 'Increments decided in Excel', 'Ratings leave the system, get edited in a spreadsheet, and come back as letters nobody can trace.'],
              ['"Is this fair across teams?"', 'Calibration without data', 'Leaders argue about people without seeing the work. Strict and lenient managers are never evened out.'],
            ]}
          />
        </div>
      </section>

      <section className="band soft" id="loop" aria-labelledby="loop-h">
        <div className="wrap">
          <Eyebrow>The closed loop</Eyebrow>
          <h2 id="loop-h">One closed loop, from the first goal to the payslip</h2>
          <p className="lede">Every step keeps its record, all the way to payroll. Pick a step.</p>
          <LoopExplorer />
          <Ctas><DemoBtn label="See the full loop in a demo" interest="Performance & appraisal" /></Ctas>
        </div>
      </section>

      <section className="band" id="product" aria-labelledby="prod-h">
        <div className="wrap">
          <Eyebrow>Capabilities</Eyebrow>
          <h2 id="prod-h">Everything an HR team of one needs, in one place</h2>
          <p className="lede">Everyday HR is in every plan. Switch on performance, pay and hiring when needed.</p>
          <ModuleTabs included={<ModulesGrid only="Included" />} addons={<ModulesGrid only="Add-on" />} />
          <Ctas><Link className="btn b1" href="/product">Explore all features</Link></Ctas>
        </div>
      </section>

      <section className="band soft" aria-labelledby="steps-h">
        <div className="wrap">
          <Eyebrow>How it works</Eyebrow>
          <h2 id="steps-h">Getting started with Alvora</h2>
          <p className="lede">Set up with you, from your spreadsheet to your first appraisal cycle.</p>
          <StartSteps />
          <Ctas><DemoBtn label="Plan my setup in a demo" /></Ctas>
        </div>
      </section>

      <section className="band" id="industries" aria-labelledby="ind-h">
        <div className="wrap">
          <Eyebrow>Industries</Eyebrow>
          <h2 id="ind-h">Made for the way your industry works</h2>
          <p className="lede">Built for companies with plants, campuses, sites and stores.</p>
          <Industries />
        </div>
      </section>

      <section className="band soft" id="sizes" aria-labelledby="size-h">
        <div className="wrap">
          <Eyebrow>By company size</Eyebrow>
          <h2 id="size-h">Works for your size of team</h2>
          <p className="lede">From one HR person to a team that reports to the board.</p>
          <TeamSizes />
        </div>
      </section>

      <section className="band" aria-labelledby="cal-h">
        <div className="wrap cal">
          <div>
            <Eyebrow>Calibration</Eyebrow>
            <h2 id="cal-h">Calibrate with the work on the table, not opinions</h2>
            <p className="lede">See every rating beside its evidence, and fix outliers before letters go out.</p>
            <ul className="ticks">
              <li><Icon name="check" size={20} stroke={2.6} /><span><b>No forced bell curve.</b> You decide.</span></li>
              <li><Icon name="check" size={20} stroke={2.6} /><span><b>A person decides every rating.</b> Every change keeps its reason.</span></li>
              <li><Icon name="check" size={20} stroke={2.6} /><span><b>Flags for thin evidence.</b> Checked before approval.</span></li>
            </ul>
            <Ctas><DemoBtn label="Book a calibration demo" interest="Performance & appraisal" /></Ctas>
          </div>
          <CalibrationBoard />
        </div>
      </section>

      <section className="band soft" id="roles" aria-labelledby="per-h">
        <div className="wrap">
          <Eyebrow>Who it is for</Eyebrow>
          <h2 id="per-h">Made for the three people who decide</h2>
          <p className="lede">The HR head, the founder and the CFO each get what they need.</p>
          <Personas />
        </div>
      </section>

      <section className="band" aria-labelledby="why-h">
        <div className="wrap">
          <Eyebrow>Why Alvora</Eyebrow>
          <h2 id="why-h">Why HR teams pick Alvora</h2>
          <WhyAlvora />
        </div>
      </section>

      <section className="band soft" aria-labelledby="trust-h">
        <div className="wrap">
          <Eyebrow>Security</Eyebrow>
          <h2 id="trust-h">Your employee data, handled carefully</h2>
          <p className="lede">Where your data lives, who sees it, and what we refuse to build.</p>
          <TrustPoints />
          <Ctas><Link className="btn b1" href="/security">Read how we protect your data</Link></Ctas>
        </div>
      </section>

      <section className="band" id="pricing" aria-labelledby="pr-h">
        <div className="wrap">
          <Eyebrow>Pricing</Eyebrow>
          <h2 id="pr-h">Simple pricing, based on your headcount</h2>
          <p className="lede">Every plan includes core HR. Add performance, pay and hiring when needed. No fee for standard setup.</p>
          <PricingCalculator compact />
        </div>
      </section>

      <section className="band soft" aria-labelledby="blog-h">
        <div className="wrap">
          <Eyebrow>Blog</Eyebrow>
          <h2 id="blog-h">Latest from the blog</h2>
          <p className="lede">Guides on appraisals, increments, attendance and compliance, written for HR teams of one to ten people.</p>
          <LatestPosts />
          <Ctas><Link className="btn b2 bout" href="/blog">See all articles</Link></Ctas>
        </div>
      </section>

      <section className="band" id="faq" aria-labelledby="faq-h">
        <div className="wrap faq">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2 id="faq-h">Questions buyers ask us</h2>
            <p className="lede">Something else? Ask us on WhatsApp.</p>
            <Ctas><WaBtn text="Hi Alvora, I have a question about your platform:" /></Ctas>
          </div>
          <Faq />
        </div>
      </section>

      <section className="band demo" id="demo" aria-labelledby="demo-h">
        <div className="wrap">
          <div>
            <h2 id="demo-h">See your own appraisal cycle in Alvora</h2>
            <p className="lede">Thirty minutes, your own goals, from evidence to payroll. No slides.</p>
            <ul className="chips" style={{ flexDirection: 'column', gap: 10 }}>
              {['We reply within one working day', 'Demo in English or Hindi', 'No credit card, no commitment'].map((c) => <li key={c}><Icon name="check" size={18} stroke={2.4} />{c}</li>)}
            </ul>
          </div>
          <EnquiryForm page="Home" />
        </div>
      </section>
    </>
  )
}
