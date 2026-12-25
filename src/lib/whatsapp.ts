import { SITE } from './site'

// Optional server-side delivery of each enquiry to the sales WhatsApp number through the
// WhatsApp Business Cloud API. Meta only lets a business start a conversation with an
// approved template, so the template must take one text parameter (the enquiry summary).
// If the env vars are not set, this does nothing and the visitor's wa.me link is the only route.

export async function sendEnquiryToSales(summary: string): Promise<'sent' | 'skipped' | 'failed'> {
  const token = process.env.WHATSAPP_TOKEN
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID
  const template = process.env.WHATSAPP_TEMPLATE_NAME
  if (!token || !phoneId || !template) return 'skipped'
  try {
    const res = await fetch(`https://graph.facebook.com/v21.0/${encodeURIComponent(phoneId)}/messages`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: SITE.whatsapp,
        type: 'template',
        template: {
          name: template,
          language: { code: process.env.WHATSAPP_TEMPLATE_LANG || 'en' },
          // Template parameters cannot contain new lines; join fields with separators.
          components: [{ type: 'body', parameters: [{ type: 'text', text: summary.replace(/\s*\n\s*/g, ' | ').slice(0, 1000) }] }],
        },
      }),
      signal: AbortSignal.timeout(8000),
    })
    return res.ok ? 'sent' : 'failed'
  } catch {
    return 'failed'
  }
}
