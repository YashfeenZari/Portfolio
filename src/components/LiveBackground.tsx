/**
 * Light hex “honeycomb” field + optional subtle drift (reference: nikolaradeski-style).
 */
export function LiveBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-neutral-100"
      aria-hidden
    >
      <div className="absolute inset-0 bg-[radial-gradient(70%_54%_at_10%_12%,rgba(255,255,255,0.74),transparent_70%),radial-gradient(62%_46%_at_86%_16%,rgba(174,226,255,0.28),transparent_72%),radial-gradient(66%_52%_at_50%_86%,rgba(185,243,252,0.24),transparent_74%)]" />
      <svg className="hex-live absolute inset-0 h-full w-full text-neutral-800/10" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="hexPattern" width="56" height="100" patternUnits="userSpaceOnUse">
            <path
              d="M28 2 L52 15.5 V42.5 L28 56 L4 42.5 V15.5 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.6"
            />
            <path
              d="M28 56 L52 69.5 V96.5 L28 110 L4 96.5 V69.5 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.6"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hexPattern)" />
      </svg>
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-50/70 via-neutral-50/34 to-neutral-100/30" />
    </div>
  )
}
