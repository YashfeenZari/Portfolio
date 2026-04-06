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
          className="overflow-hidden rounded-2xl border border-neutral-200/80 bg-white/78 shadow-[0_8px_28px_rgba(15,23,42,0.06)] backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#8fc4e9]/70 hover:shadow-[0_16px_36px_rgba(20,44,66,0.12)]"
        >
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex h-full flex-col outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-100 ${
              i % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'
            }`}
          >
            <div
              className={`relative flex aspect-[16/10] flex-col justify-between overflow-hidden text-white transition ${
                p.thumb ? 'bg-neutral-200' : 'bg-neutral-700 group-hover:bg-neutral-600'
              } md:aspect-auto md:min-h-full md:w-[280px] md:shrink-0`}
            >
              {p.thumb ? (
                <>
                  <img
                    src={publicAsset(p.thumb)}
                    alt={`${p.title} preview`}
                    className={[
                      'absolute inset-0 h-full w-full object-cover saturate-[0.82] transition duration-500 group-hover:scale-[1.04] group-hover:saturate-100',
                      p.id === 'encode-lms'
                        ? 'object-[50%_34%] scale-[1.1]'
                        : 'object-top',
                    ].join(' ')}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/72 via-neutral-900/20 to-transparent" />
                </>
              ) : null}
              <div className="relative m-5 flex items-center justify-between sm:m-6">
                <span
                  className={`text-[10px] font-semibold tracking-[0.22em] uppercase ${
                    p.thumb ? 'text-white/80' : 'text-white/50'
                  }`}
                >
                  Featured Project
                </span>
                <span className="rounded-full border border-white/40 bg-white/15 px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-white/90 backdrop-blur-[2px]">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="relative m-5 font-display text-[1.7rem] font-bold tracking-tight drop-shadow-sm sm:m-6 sm:text-[1.95rem]">
                {p.title}
              </h3>
            </div>
            <div
              className={`flex flex-1 flex-col justify-between gap-4 border-t border-neutral-200/90 bg-gradient-to-b from-white/96 to-[#eef6fc]/72 p-5 sm:p-6 md:border-t-0 ${
                i % 2 === 1 ? 'md:border-r' : 'md:border-l'
              }`}
            >
              <div className="space-y-3">
                <p className="text-[15px] font-semibold leading-6 text-neutral-900">{p.summary}</p>
                <ul className="space-y-2">
                  {p.highlights.slice(0, 3).map((point) => (
                    <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-neutral-700">
                      <span className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#93c6e7]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap gap-2">
                  {p.tags.slice(0, 3).map((t) => (
                    <span key={t} className="rounded-full border border-neutral-200/80 bg-neutral-50/70 px-2.5 py-0.5 text-[11px] font-medium text-neutral-600">
                      ● {t}
                    </span>
                  ))}
                  {p.tags.length > 3 ? (
                    <span className="rounded-full border border-neutral-200/80 bg-neutral-50/70 px-2.5 py-0.5 text-[11px] font-medium text-neutral-500">
                      +{p.tags.length - 3}
                    </span>
                  ) : null}
                </div>
                <span className="inline-flex items-center rounded-full border border-[#8fc4e9]/80 bg-[#8fc4e9]/15 px-3 py-1 text-[11px] font-semibold text-[#305b79] transition group-hover:bg-[#8fc4e9]/25">
                  View Project
                </span>
              </div>
            </div>
          </a>
        </motion.article>
      ))}
    </div>
  )
}
