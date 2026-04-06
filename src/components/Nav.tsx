/** Order matches page flow: About → Portfolio → Skills → Education */
const links = [
  { href: '#about' as const, label: 'About', chevron: false as const },
  { href: '#work' as const, label: 'Portfolio', chevron: true as const },
  { href: '#skills' as const, label: 'Skills', chevron: false as const },
  { href: '#education' as const, label: 'Education', chevron: false as const },
]

function HomeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 10.5L12 4l8 6.5V20a1 1 0 01-1 1h-5v-6H10v6H5a1 1 0 01-1-1v-9.5z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Floating bottom pill — reference-style dock */
export function Nav() {
  return (
    <nav
      aria-label="Primary"
      className="fixed bottom-5 left-1/2 z-50 flex max-w-[calc(100vw-1.5rem)] -translate-x-1/2 items-center gap-1 rounded-full border border-white/10 bg-neutral-900/95 px-2 py-2 shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-md sm:gap-2 sm:px-3"
    >
      <a
        href="#home"
        aria-label="Home"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white transition hover:bg-white/10"
      >
        <HomeIcon />
      </a>
      <div className="mx-1 hidden h-6 w-px bg-white/15 sm:block" aria-hidden />
      <ul className="flex items-center gap-0.5 sm:gap-1">
        {links.map(({ href, label, chevron }) => (
          <li key={href}>
            <a
              href={href}
              className="block whitespace-nowrap rounded-full px-2.5 py-2 text-[11px] font-medium text-white/85 transition hover:bg-white/10 hover:text-white sm:px-3 sm:text-xs"
            >
              {label}
              {chevron ? <span className="ml-0.5 opacity-70">&gt;</span> : null}
            </a>
          </li>
        ))}
      </ul>
      <a
        href="#contact"
        className="ml-1 inline-flex h-9 shrink-0 items-center justify-center rounded-full bg-[#93c6e7] px-3 text-[11px] leading-none font-bold text-neutral-900 transition hover:bg-[#7fb4d8] sm:h-10 sm:px-4 sm:text-xs"
      >
        Contact me
      </a>
    </nav>
  )
}
