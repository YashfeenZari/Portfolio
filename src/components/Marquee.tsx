export function Marquee({ text }: { text: string }) {
  const chunk = `${text} ✦ `
  const repeated = chunk.repeat(10)
  return (
    <div className="overflow-hidden border-y border-neutral-900 bg-neutral-900 py-3 text-white">
      <div className="flex w-max animate-marquee whitespace-nowrap font-display text-sm font-semibold tracking-wide uppercase">
        <span className="shrink-0 px-6">{repeated}</span>
        <span className="shrink-0 px-6" aria-hidden>
          {repeated}
        </span>
      </div>
    </div>
  )
}
