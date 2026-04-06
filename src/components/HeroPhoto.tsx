import { useEffect, useState } from 'react'
import { profile } from '../data/profile'

function assetUrl(name: string) {
  const base = import.meta.env.BASE_URL
  const prefix = base.endsWith('/') ? base : `${base}/`
  return `${prefix}${name}`
}

/**
 * Owner photo: add `public/profile.png` or `public/profile.jpg` (PNG is tried first).
 * If neither exists, shows a minimal initials placeholder.
 */
export function HeroPhoto({
  className = '',
  compact = false,
}: {
  className?: string
  /** Narrower frame for split-hero columns so type + photo fit without overflow */
  compact?: boolean
}) {
  const [src, setSrc] = useState<string | null>(null)

  useEffect(() => {
    const png = assetUrl('profile.png')
    const jpg = assetUrl('profile.jpg')
    const first = new Image()
    first.onload = () => setSrc(png)
    first.onerror = () => {
      const second = new Image()
      second.onload = () => setSrc(jpg)
      second.onerror = () => setSrc(null)
      second.src = jpg
    }
    first.src = png
  }, [])

  const initials = profile.name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  const frame =
    'relative aspect-square w-full overflow-hidden rounded-full border border-neutral-200 bg-neutral-100 shadow-[0_14px_36px_-18px_rgba(0,0,0,0.34)]'

  return (
    <figure className={`relative ${className}`}>
      <div
        className={
          compact
            ? `${frame} max-w-[208px] sm:max-w-[228px]`
            : `${frame} max-w-[228px] sm:max-w-[248px] lg:max-w-[min(100%,288px)]`
        }
      >
        {src ? (
          <img
            src={src}
            alt={profile.name}
            className="h-full w-full scale-[1.08] object-cover [object-position:50%_24%]"
          />
        ) : (
          <div className="flex h-full min-h-[220px] w-full items-center justify-center sm:min-h-[240px]">
            <span className="font-display text-4xl font-black tracking-tight text-neutral-300 sm:text-5xl">
              {initials}
            </span>
          </div>
        )}
      </div>
      <figcaption className="sr-only">{profile.name}</figcaption>
    </figure>
  )
}
