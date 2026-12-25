import type { Metadata } from 'next'
import { PageHead } from '@/components/Sections'

export const metadata: Metadata = {
  title: 'Terms of use',
  description: 'The terms for using the Alvora website, run by AllAboutHR. Your Alvora subscription is covered by its own separate agreement.',
  alternates: { canonical: '/terms' },
  openGraph: { url: '/terms' },
}

export default function TermsPage() {
  return (
    <>
      <PageHead title="Terms of use" lede="The terms for using this website. Your Alvora subscription has its own agreement." crumb={[['Home', '/'], ['Terms of use']]} />
      <section className="band">
        <div className="wrap legal-doc">
          <p className="draft">Draft for legal review. These terms must be checked by a lawyer before the site goes live.</p>
          <h2>Using this website</h2>
          <p>This website gives information about Alvora, a product of AllAboutHR. You may use it to learn about the product, read our articles and contact us.</p>
          <h2>Information on this site</h2>
          <p>We keep the information accurate and up to date, but features and prices can change. Prices are shown before GST. The agreement you sign with us is what applies to your subscription.</p>
          <h2>Content</h2>
          <p>The text, design and logos on this site belong to AllAboutHR. You may share links to our pages and articles. Please ask before copying content.</p>
          <h2>Links to other sites</h2>
          <p>Links to WhatsApp, social networks and other sites are for convenience. Their own terms apply.</p>
          <h2>Contact</h2>
          <p>Questions about these terms: contact us through the contact page.</p>
        </div>
      </section>
    </>
  )
}
