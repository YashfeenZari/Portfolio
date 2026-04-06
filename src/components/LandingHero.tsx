import { useEffect, useState, type RefObject } from 'react'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { HeroPhoto } from './HeroPhoto'
import { profile } from '../data/profile'

function MumbaiClock() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const fmt = () =>
      new Date().toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      })
    setTime(fmt())
    const id = window.setInterval(() => setTime(fmt()), 30_000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <span className="tabular-nums text-neutral-500">
      {time || '—'}
      {time ? ' IST' : ''}
    </span>
  )
}

type Props = {
  first: string
  middle: string
  last: string
  /** Entire scrollable page — drives hero text fade vs scroll. */
  pageScrollRef: RefObject<HTMLElement | null>
}

/**
 * Split-type hero + intro. The profile photo lives only in this hero block (center column on lg+).
 * On small screens the same `HeroPhoto` is shown; About uses a spacer / mobile photo only.
 */
export function LandingHero({ first, middle, last, pageScrollRef }: Props) {
  const reduceMotion = useReducedMotion()
  const [introVisible, setIntroVisible] = useState(() => !reduceMotion)

  const { scrollYProgress } = useScroll({
    target: pageScrollRef,
    offset: ['start start', 'end end'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: reduceMotion ? 300 : 90,
    damping: reduceMotion ? 40 : 28,
    mass: reduceMotion ? 0.3 : 0.85,
  })

  const fadeProgress = reduceMotion ? scrollYProgress : smoothProgress

  /** Fade hero content as user scrolls down the page */
  const heroFade = useTransform(
    fadeProgress,
    [0, 0.04, 0.09, 0.15, 0.22, 0.3],
    [1, 1, 0.92, 0.72, 0.38, 0.08],
  )
  const ctaFade = useTransform(
    fadeProgress,
    [0, 0.06, 0.12, 0.2, 0.28, 0.34],
    [1, 1, 0.88, 0.55, 0.22, 0.06],
  )

  useEffect(() => {
    if (reduceMotion) {
      setIntroVisible(false)
      return
    }
    const leave = window.setTimeout(() => setIntroVisible(false), 2400)
    return () => window.clearTimeout(leave)
  }, [reduceMotion])

  useEffect(() => {
    if (!introVisible || reduceMotion) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [introVisible, reduceMotion])

  useEffect(() => {
    if (!introVisible || reduceMotion) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIntroVisible(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [introVisible, reduceMotion])

  const stickyHero = (
    <div
      id="home"
      className="sticky top-0 flex min-h-[100svh] max-w-[100vw] flex-col justify-center overflow-x-hidden overflow-y-visible pb-28 pt-16 sm:pb-32 sm:pt-20"
    >
      <div className="relative mx-auto w-full min-w-0 max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="grid min-w-0 items-center gap-8 sm:gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(172px,248px)_minmax(0,1fr)] lg:gap-2 xl:gap-5">
          <motion.div
            style={{ opacity: heroFade }}
            className="order-2 min-w-0 text-center will-change-[opacity] lg:order-1 lg:text-right"
          >
            <p className="text-[10px] font-semibold tracking-[0.2em] text-neutral-500 uppercase sm:text-xs">
              {profile.heroLeftKicker}
            </p>
            <h1 className="font-display mt-3 text-[clamp(1.65rem,5.8vw,2.85rem)] leading-[0.92] font-extrabold tracking-[-0.02em] text-neutral-900 uppercase sm:text-[clamp(1.75rem,4.5vw,3.15rem)] lg:text-[clamp(1.45rem,calc(0.55rem+2.85vw),3.35rem)]">
              {first}
            </h1>
            {middle ? <p className="mt-2 text-sm font-medium text-neutral-400">{middle}</p> : null}
          </motion.div>

          <div className="order-1 flex min-h-0 min-w-0 shrink-0 justify-center lg:order-2 lg:px-1">
            <div className="w-full max-w-[min(78vw,260px)] sm:max-w-[280px] lg:max-w-[min(24vw,260px)]">
              <HeroPhoto className="w-full" compact />
            </div>
          </div>

          <motion.div
            style={{ opacity: heroFade }}
            className="order-3 min-w-0 text-center will-change-[opacity] lg:-ml-1 lg:text-left"
          >
            <p className="mx-auto max-w-[20rem] text-[10px] font-semibold tracking-[0.2em] text-neutral-500 uppercase sm:text-xs lg:mx-0">
              {profile.role}
            </p>
            <h1 className="font-display mt-3 text-[clamp(1.65rem,5.8vw,2.85rem)] leading-[0.92] font-extrabold tracking-[-0.02em] text-neutral-900 uppercase sm:text-[clamp(1.75rem,4.5vw,3.15rem)] lg:text-[clamp(1.45rem,calc(0.55rem+2.85vw),3.35rem)]">
              {last}
            </h1>
            <p className="mt-4 text-xs text-neutral-500 sm:text-sm">
              {profile.location} — <MumbaiClock />
            </p>
          </motion.div>
        </div>

        <motion.div
          style={{ opacity: ctaFade }}
          initial={reduceMotion ? false : { y: 14 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.35, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 flex flex-wrap items-center justify-center gap-3 will-change-[opacity] sm:gap-4"
        >
          <a
            href="#work"
            className="rounded-full border-2 border-neutral-900 bg-neutral-900 px-6 py-2.5 text-xs font-bold text-white transition hover:bg-transparent hover:text-neutral-900 sm:px-8 sm:text-sm"
          >
            Selected work
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full border-2 border-neutral-900 px-6 py-2.5 text-xs font-bold text-neutral-900 transition hover:bg-neutral-900 hover:text-white sm:px-8 sm:text-sm"
          >
            Email
          </a>
          <a
            href="/resume/resume-template-v2.html"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border-2 border-neutral-900 px-6 py-2.5 text-xs font-bold text-neutral-900 transition hover:bg-neutral-900 hover:text-white sm:px-8 sm:text-sm"
          >
            View Resume
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-2 text-xs font-semibold text-neutral-600 hover:text-neutral-900 sm:text-sm"
          >
            LinkedIn
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-2 text-xs font-semibold text-neutral-600 hover:text-neutral-900 sm:text-sm"
          >
            GitHub
          </a>
        </motion.div>
      </div>
    </div>
  )

  return (
    <>
      <AnimatePresence>
        {introVisible ? (
          <motion.div
            key="hero-intro"
            role="dialog"
            aria-label="Welcome"
            aria-live="polite"
            tabIndex={-1}
            className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center gap-3 bg-[linear-gradient(160deg,rgba(255,255,255,0.985)_0%,rgba(243,251,255,0.92)_52%,rgba(235,246,252,0.86)_100%)] px-6"
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
            }}
            onClick={() => setIntroVisible(false)}
          >
            <motion.p
              className="pointer-events-none text-[11px] font-semibold tracking-[0.35em] text-neutral-500 uppercase"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              Hello, it&apos;s me
            </motion.p>
            <motion.p
              className="pointer-events-none font-display text-[clamp(2rem,8vw,3.25rem)] font-extrabold tracking-tight text-neutral-900"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            >
              {first}
            </motion.p>
            <motion.div
              className="pointer-events-none mt-6 h-px w-12 bg-neutral-300"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>

      {stickyHero}
    </>
  )
}
