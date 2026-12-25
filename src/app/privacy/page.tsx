import type { Metadata } from 'next'
import { PageHead } from '@/components/Sections'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy notice',
  description: 'How Alvora and AllAboutHR collect and use personal data from this website, including enquiries sent through the contact form and WhatsApp.',
  alternates: { canonical: '/privacy' },
  openGraph: { url: '/privacy' },
}

export default function PrivacyPage() {
  return (
    <>
      <PageHead title="Privacy notice" lede="How we handle personal data that you share with us through this website." crumb={[['Home', '/'], ['Privacy notice']]} />
      <section className="band">
        <div className="wrap legal-doc">
          <p className="draft">Draft for legal review. This notice must be checked by a lawyer before the site goes live.</p>
          <h2>Who we are</h2>
          <p>This website is run by AllAboutHR for its product Alvora. For this website, AllAboutHR decides why and how your personal data is used.</p>
          <h2>What we collect</h2>
          <ul>
            <li><b>Enquiry form:</b> your name, mobile number, company, optional email and city, company size, the topics you choose and your message.</li>
            <li><b>WhatsApp:</b> if you message us, WhatsApp shares your number and messages with us. WhatsApp&apos;s own privacy policy applies to its service.</li>
            <li><b>Technical data:</b> our hosting provider records basic request data, such as IP address and browser type, to run and protect the site.</li>
          </ul>
          <h2>Why we use it</h2>
          <p>Only to reply to your enquiry, arrange a demo, send you a quote and follow up about Alvora. We do not sell your data and we do not use it for unrelated marketing without asking you.</p>
          <h2>How long we keep it</h2>
          <p>We keep enquiry details for as long as needed to respond and follow up, and delete them when they are no longer needed for that purpose.</p>
          <h2 id="cookies">Cookies</h2>
          <p>This website does not use advertising or analytics cookies. The blog admin area sets one strictly necessary cookie for staff who log in.</p>
          <h2>Your rights</h2>
          <p>Under the Digital Personal Data Protection Act, 2023 you can ask to see, correct or erase the personal data we hold about you, and withdraw your consent at any time.</p>
          <h2>Contact and grievances</h2>
          <p>Write to us on WhatsApp or call {SITE.phoneDisplay}. A named grievance officer and email address will be listed here before launch.</p>
        </div>
      </section>
    </>
  )
}
