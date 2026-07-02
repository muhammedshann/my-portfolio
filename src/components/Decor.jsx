// Original SVG marks — arrows, asterisk, underline, blob.

export function Blob({ className = '', ...rest }) {
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" aria-hidden {...rest}>
      <path
        fill="currentColor"
        d="M44 30c26-16 66-18 92 2 24 18 30 52 20 84-9 30-32 52-62 60-32 8-70 2-88-22-18-24-16-62 2-90 10-16 22-26 36-34Z"
      />
    </svg>
  )
}

export function Arrow({ className = '', ...rest }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden
      {...rest}
    >
      <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ArrowDown({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 40 60" fill="none" aria-hidden>
      <path
        d="M20 4v46M20 50l-12-14M20 50l12-14"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Asterisk({ className = '', ...rest }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden {...rest}>
      <path
        d="M24 4v40M8.7 12.7l30.6 22.6M39.3 12.7 8.7 35.3M4 24h40"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Underline({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 300 24" fill="none" aria-hidden preserveAspectRatio="none">
      <path d="M4 16C70 6 150 4 296 12" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}
