import Image from 'next/image'
import type { ImageEntry } from '@/lib/images'

/** The one image slot used across the site. Pass an entry from src/lib/images.ts. */
export function Picture({ image, className, preload, sizes = '(max-width: 980px) 100vw, 50vw', decorative }: { image: ImageEntry; className?: string; preload?: boolean; sizes?: string; decorative?: boolean }) {
  return (
    <Image
      src={image.src}
      alt={decorative ? '' : image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      preload={preload}
      className={className}
      // Next.js does not resize SVG files; photos (jpg, png, webp) are resized as normal.
      unoptimized={image.src.endsWith('.svg')}
    />
  )
}
