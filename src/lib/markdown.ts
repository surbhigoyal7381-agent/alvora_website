// A small, safe Markdown subset for blog posts: ## and ### headings, - lists, **bold**, paragraphs.
// Everything is escaped first, so text typed in the admin can never inject HTML.

export const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string)

export const slugify = (t: string) =>
  t.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-').replace(/-+/g, '-').slice(0, 70)

const inline = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')

export function renderMarkdown(md: string): string {
  return md
    .split(/\n{2,}/)
    .map((raw) => {
      const b = raw.trim()
      if (!b) return ''
      if (b.startsWith('### ')) return `<h3>${inline(b.slice(4))}</h3>`
      if (b.startsWith('## ')) return `<h2 id="s-${slugify(b.slice(3))}">${inline(b.slice(3))}</h2>`
      const lines = b.split('\n')
      if (lines.every((l) => l.trim().startsWith('- ')))
        return `<ul>${lines.map((l) => `<li>${inline(l.trim().slice(2))}</li>`).join('')}</ul>`
      return `<p>${inline(b).replace(/\n/g, '<br>')}</p>`
    })
    .join('')
}

export const headings = (md: string) => [...md.matchAll(/^## (.+)$/gm)].map((m) => ({ id: `s-${slugify(m[1])}`, text: m[1] }))
export const wordCount = (t: string) => (t.match(/\S+/g) || []).length
export const readingMinutes = (t: string) => Math.max(1, Math.round(wordCount(t) / 200))
