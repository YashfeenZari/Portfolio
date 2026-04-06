import { useReducedMotion } from 'framer-motion'
import { HeroPhoto } from './HeroPhoto'

/**
 * About column: hero already shows the profile photo on desktop — here we reserve layout (lg+) or
 * show a static duplicate when `prefers-reduced-motion`. On small screens the photo is inline below copy.
 */
export function AboutPortrait() {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return (
      <div className="flex justify-center lg:sticky lg:top-28 lg:justify-end">
        <HeroPhoto className="w-full max-w-[280px] lg:max-w-[260px]" />
      </div>
    )
  }

  return (
    <>
      <div
        className="hidden min-h-[min(380px,42vh)] w-full max-w-[260px] lg:block lg:justify-self-end"
        aria-hidden
      />
      <div className="flex justify-center lg:hidden">
        <HeroPhoto className="w-full max-w-[280px]" />
      </div>
    </>
  )
}
