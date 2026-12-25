import Link from 'next/link'
import { Icon } from './Icon'
import { Picture } from './Picture'
import type { ImageEntry } from '@/lib/images'
import { PORTAL_FEATURES, type PortalFeature } from '@/lib/portal'

/** A portal screenshot in a simple app window frame. The portal's web address is never shown. */
export function PortalShot({ image, caption, preload, sizes = '(max-width: 980px) 100vw, 1100px' }: { image: ImageEntry; caption?: string; preload?: boolean; sizes?: string }) {
  const tall = image.height > image.width
  return (
    <figure className={`pframe${tall ? ' tall' : ''}`}>
      <div className="pframe-win">
        <div className="pframe-bar" aria-hidden="true"><i /><i /><i /></div>
        <Picture image={image} className="pframe-pic" preload={preload} sizes={tall ? '(max-width: 600px) 100vw, 460px' : sizes} />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

/** Links between the five portal screens, in loop order. */
export function PortalNav({ current }: { current?: PortalFeature['slug'] }) {
  return (
    <nav className="pnav" aria-label="Portal screens">
      {PORTAL_FEATURES.map((f) => (
        <Link key={f.slug} href={`/product/${f.slug}`} aria-current={f.slug === current ? 'page' : undefined}>
          <Icon name={f.icon} size={18} />
          {f.title}
        </Link>
      ))}
    </nav>
  )
}

/** Five cards, one per portal screen, for the product page. */
export function PortalCards() {
  return (
    <div className="pcards">
      {PORTAL_FEATURES.map((f) => (
        <Link key={f.slug} className="pcard-p" href={`/product/${f.slug}`}>
          <span className="pcard-pic"><Picture image={f.shots[0].image} decorative sizes="(max-width: 600px) 100vw, 380px" /></span>
          <span className="pcard-txt">
            <span className="pcard-h"><Icon name={f.icon} size={18} />{f.title}</span>
            <small>{f.lede}</small>
            <span className="pcard-go">See the {f.title.toLowerCase()} screen <span aria-hidden="true">→</span></span>
          </span>
        </Link>
      ))}
    </div>
  )
}
