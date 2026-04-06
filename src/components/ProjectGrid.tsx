import { motion, useReducedMotion } from 'framer-motion'
import type { Project } from '../data/projects'

function publicAsset(path: string) {
  const base = import.meta.env.BASE_URL
  const prefix = base.endsWith('/') ? base : `${base}/`
  return `${prefix}${path.replace(/^\//, '')}`
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.05,
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  }),
}

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const reduceMotion = useReducedMotion()

  return (
    <div className="space-y-5 sm:space-y-6">
      {projects.map((p, i) => (
        <motion.article
          key={p.id}
          custom={i}
          initial={reduceMotion ? false : 'hidden'}
          whileInView={reduceMotion ? undefined : 'show'}
          viewport={{ once: true, margin: '-40px' }}
          variants={cardVariants}
          className="overflow-hidden rounded-2xl border border-neutral-200 bg-white/90"
        >
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid h-full outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-100 md:grid-cols-[minmax(220px,320px)_minmax(0,1fr)]"
          >
            <div
              className={`relative flex aspect-[16/10] flex-col justify-between overflow-hidden text-white transition md:aspect-auto ${
                p.thumb ? 'bg-neutral-200' : 'bg-neutral-700 group-hover:bg-neutral-600'
              }`}
            >
              {p.thumb ? (
                <>
                  <img
                    src={publicAsset(p.thumb)}
                    alt={`${p.title} preview`}
                    className={[
                      'absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]',
                      p.id === 'encode-lms'
                        ? 'object-[50%_34%] scale-[1.1]'
                        : 'object-top',
                    ].join(' ')}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/78 via-neutral-900/20 to-transparent" />
                </>
              ) : null}
              <span
                className={`relative m-5 text-[10px] font-semibold tracking-[0.25em] uppercase sm:m-6 ${
                  p.thumb ? 'text-white/80' : 'text-white/50'
                }`}
              >
                Live site
              </span>
              <h3 className="relative m-5 font-display text-2xl font-bold tracking-tight drop-shadow-sm sm:m-6 sm:text-3xl">
                {p.title}
              </h3>
            </div>
            <div className="flex flex-1 flex-col justify-between gap-4 border-t border-neutral-200 bg-gradient-to-b from-white/95 to-[#eef6fc]/70 p-5 sm:p-6 md:border-t-0 md:border-l">
              <div className="space-y-3">
                <p className="text-base font-semibold text-neutral-900">{p.summary}</p>
                <ul className="space-y-2">
                  {p.highlights.map((point) => (
                    <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-neutral-700">
                      <span className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#93c6e7]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-full border border-neutral-200/80 bg-neutral-50/70 px-2.5 py-0.5 text-[11px] font-medium text-neutral-600">
                      {t}
                    </span>
                  ))}
                </div>
                <span className="text-sm font-bold text-neutral-900 group-hover:underline">
                  Open →
                </span>
              </div>
            </div>
          </a>
        </motion.article>
      ))}
    </div>
  )
}
