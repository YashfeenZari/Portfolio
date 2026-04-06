import { profile } from '../data/profile'

const groups = profile.skillGroups

/**
 * Static skills grid: cleaner hierarchy, no repeating marquee.
 */
export function SkillsCarousel() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
        {groups.map((group, index) => (
          <SkillCard key={group.id} group={group} index={index} />
        ))}
      </div>
    </div>
  )
}

function SkillCard({
  group,
  index,
}: {
  group: (typeof groups)[number]
  index: number
}) {
  const n = String(index + 1).padStart(2, '0')

  return (
    <article
      className={[
        'flex min-h-[260px] flex-col rounded-2xl border border-neutral-200 p-5 sm:min-h-[280px] sm:p-6',
        'bg-gradient-to-br from-white via-[#f6fbff] to-[#e8f2fa]',
        'transition-[transform,box-shadow] duration-300 ease-out',
        'hover:-translate-y-0.5 hover:border-[#93c6e7]/75 hover:shadow-[0_12px_24px_-20px_rgba(8,2,2,0.45)]',
      ].join(' ')}
    >
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-neutral-200 pb-3">
        <h3 className="font-display text-base font-bold leading-tight tracking-tight text-neutral-900 sm:text-lg">
          <span className="text-neutral-400">{n}.</span> {group.title}
        </h3>
        <span className="shrink-0 text-lg opacity-80 sm:text-xl" aria-hidden>
          {group.icon}
        </span>
      </div>

      <ul
        className="mt-4 flex min-h-0 flex-1 flex-col gap-2.5"
        aria-label={`Skills: ${group.title}`}
      >
        {group.items.slice(0, 4).map((item) => (
          <li
            key={item}
            className="flex gap-3 py-0.5 text-[13px] leading-snug text-neutral-700 sm:text-sm"
          >
            <span className="mt-[0.42em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#93c6e7]" aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  )
}
