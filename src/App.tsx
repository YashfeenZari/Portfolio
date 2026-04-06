import { useEffect, useMemo, useRef, useState } from 'react'
import { LandingHero } from './components/LandingHero'
import { SkillsCarousel } from './components/SkillsCarousel'
import { LiveBackground } from './components/LiveBackground'
import { Marquee } from './components/Marquee'
import { Nav } from './components/Nav'
import { ProjectGrid } from './components/ProjectGrid'
import { profile } from './data/profile'
import { projects } from './data/projects'

function SlashHeading({ slash, title }: { slash: string; title: string }) {
  return (
    <div className="mb-10 sm:mb-14">
      <p className="text-[11px] font-semibold tracking-[0.2em] text-neutral-400 uppercase">{slash}</p>
      <h2 className="font-display mt-3 text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl md:text-6xl">
        {title}
      </h2>
    </div>
  )
}

export default function App() {
  const pageScrollRef = useRef<HTMLDivElement>(null)
  const rotatingPreviews = useMemo(
    () =>
      projects.filter(
        (project): project is (typeof projects)[number] & { thumb: string } => Boolean(project.thumb),
      ),
    [],
  )
  const tileCount = Math.min(4, rotatingPreviews.length)
  const [tileOrder, setTileOrder] = useState<number[]>(() =>
    Array.from({ length: tileCount }, (_, i) => i),
  )

  useEffect(() => {
    setTileOrder(Array.from({ length: tileCount }, (_, i) => i))
  }, [tileCount])

  useEffect(() => {
    if (rotatingPreviews.length <= tileCount || tileCount === 0) return

    const interval = window.setInterval(() => {
      setTileOrder((prev) => {
        const next = [...prev]
        const slot = Math.floor(Math.random() * next.length)
        const used = new Set(next)
        const candidates = rotatingPreviews.map((_, i) => i).filter((i) => !used.has(i))
        if (candidates.length === 0) return prev
        next[slot] = candidates[Math.floor(Math.random() * candidates.length)]
        return next
      })
    }, 1800)

    return () => window.clearInterval(interval)
  }, [rotatingPreviews, tileCount])

  const { first, middle, last } = useMemo(() => {
    const p = profile.name.split(/\s+/)
    if (p.length < 2) return { first: profile.name, middle: '', last: '' }
    return {
      first: p[0],
      middle: p.slice(1, -1).join(' '),
      last: p[p.length - 1],
    }
  }, [])

  return (
    <div className="relative min-h-screen max-w-[100vw] overflow-x-hidden">
      <LiveBackground />
      <div className="relative z-10">
        <Nav />

        <div ref={pageScrollRef} className="relative w-full max-w-[100vw]">
          <div className="relative w-full">
            <LandingHero pageScrollRef={pageScrollRef} first={first} middle={middle} last={last} />
          </div>

          <section id="about" className="scroll-mt-24 border-t border-neutral-200 py-20 sm:py-28">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
              <SlashHeading slash="/ About" title="Creative at the core" />
              <div className="grid min-w-0 items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(260px,360px)] lg:gap-12 xl:gap-16">
                <div className="min-w-0 space-y-10">
                  <div className="space-y-6 text-base text-neutral-600 leading-relaxed">
                    {profile.about.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-[0.2em] text-neutral-400 uppercase">What I ship</p>
                    <p className="mt-4 text-lg font-medium text-neutral-900 leading-relaxed">
                      UI designs, responsive websites, and full-stack applications crafted with attention
                      to detail, usability, and visual balance.
                    </p>
                  </div>
                </div>
                {tileOrder.length > 0 ? (
                  <div className="grid grid-cols-2 gap-3 self-start lg:justify-self-end lg:sticky lg:top-20 xl:-mt-2">
                    {tileOrder.map((projectIndex, idx) => {
                      const project = rotatingPreviews[projectIndex]
                      if (!project) return null

                      return (
                        <a
                          key={`${project.id}-${idx}`}
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group block overflow-hidden rounded-xl border border-neutral-200 bg-white/70"
                          aria-label={`Open ${project.title}`}
                        >
                          <div className="relative h-28 w-full overflow-hidden bg-neutral-100 sm:h-32">
                            <img
                              src={project.thumb}
                              alt={project.title}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                            />
                          </div>
                        </a>
                      )
                    })}
                  </div>
                ) : null}
              </div>
            </div>
          </section>

        <main className="pb-28 sm:pb-32">
        <section id="work" className="scroll-mt-24 border-t border-neutral-200 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SlashHeading slash="/ Portfolio" title="Selected work" />
            <p className="-mt-4 mb-10 max-w-2xl text-neutral-600">
              A few live builds — open each to explore the full experience.
            </p>
          </div>
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <ProjectGrid projects={projects} />
          </div>
        </section>

        <section
          id="skills"
          className="relative scroll-mt-24 border-t border-neutral-200/80 py-20 sm:py-28"
        >
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neutral-300/60 to-transparent"
            aria-hidden
          />
          <div className="relative mx-auto max-w-6xl px-5 pb-2 sm:px-8">
            <SlashHeading slash="/ Skills" title="Design, tools & code" />
          </div>
          <div className="relative mt-4 w-full overflow-hidden sm:mt-6">
            <div className="relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2">
              <SkillsCarousel />
            </div>
          </div>
        </section>

        <section id="education" className="scroll-mt-24 border-t border-neutral-200 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SlashHeading slash="/ Education" title="Background" />
            <ul className="divide-y divide-neutral-200 border border-neutral-200">
              {profile.education.map((e) => (
                <li key={e.degree} className="grid gap-2 px-6 py-6 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8">
                  <div>
                    <p className="font-display text-lg font-bold text-neutral-900">{e.degree}</p>
                    <p className="mt-1 text-neutral-600">{e.school}</p>
                    <p className="mt-0.5 text-sm text-neutral-500">{e.location}</p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-sm font-semibold text-neutral-900">{e.period}</p>
                    <p className="text-sm text-neutral-500">{e.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-neutral-200 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SlashHeading slash="/ Contact" title="Let’s work together" />
            <div className="grid gap-12 lg:grid-cols-2 lg:items-end">
              <p className="max-w-md text-base leading-7 text-neutral-600 sm:text-[17px]">
                I’m open to roles and projects where thoughtful UI meets solid frontend craft — from
                interfaces and layouts to full builds. If you’re hiring, freelancing, or just want to
                explore an idea, drop a line with a bit of context and I’ll get back with a clear next
                step.
              </p>
              <div>
                <a
                  href={`mailto:${profile.email}`}
                  className="font-display block text-2xl font-bold text-neutral-900 underline-offset-4 hover:underline sm:text-3xl"
                >
                  {profile.email}
                </a>
                <a
                  href="/Yashfeen-V1-Resume-uiux-2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Yashfeen_Makbul_Zari_Resume.pdf"
                  className="mt-4 inline-flex items-center rounded-full border border-neutral-900 bg-neutral-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white hover:text-neutral-900 sm:text-sm"
                >
                  Download Resume
                </a>
                <a
                  href={`tel:${profile.phone.replace(/\s/g, '')}`}
                  className="mt-3 block text-sm text-neutral-500 hover:text-neutral-900"
                >
                  {profile.phone}
                </a>
                <div className="mt-6 flex gap-8 text-sm font-semibold">
                  <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    LinkedIn
                  </a>
                  <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Marquee text="Design that feels intentional · Interfaces people actually use · UI/UX + frontend craft · From layout to launch — let’s build something worth shipping" />

        <footer className="bg-neutral-900 px-5 py-12 text-white sm:px-8">
          <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-display text-lg font-bold">{profile.name}</p>
              <p className="mt-1 text-sm text-white/60">{profile.location}</p>
            </div>
            <p className="text-sm text-white/50">
              © {new Date().getFullYear()} · All rights reserved
            </p>
          </div>
        </footer>
        </main>
        </div>
      </div>
    </div>
  )
}
