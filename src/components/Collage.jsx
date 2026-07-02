// Reusable collage stickers — the playful, scrapbook-style decor that floats
// around the layout: dev keycaps, mini browser windows, a sunburst, framed
// grayscale photo chips and a rotating badge. All decorative (aria-hidden).

export function Keycap({ label, className = '', size = 52, r = 0, style = {}, ...rest }) {
  return (
    <span
      aria-hidden
      className={`keycap select-none ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.34, '--r': `${r}deg`, transform: `rotate(${r}deg)`, ...style }}
      {...rest}
    >
      {label}
    </span>
  )
}

export function WindowCard({ className = '', w = 160, r = 0, tint = '#F4EFE4', style = {}, ...rest }) {
  return (
    <div
      aria-hidden
      className={`overflow-hidden rounded-xl border-[1.5px] border-clay shadow-[0_5px_0_0_#171512] ${className}`}
      style={{ width: w, background: tint, '--r': `${r}deg`, transform: `rotate(${r}deg)`, ...style }}
      {...rest}
    >
      <div className="flex items-center gap-1.5 border-b-[1.5px] border-clay/70 px-2.5 py-1.5">
        <span className="h-2 w-2 rounded-full bg-chili" />
        <span className="h-2 w-2 rounded-full bg-amber" />
        <span className="h-2 w-2 rounded-full bg-sage" />
      </div>
      <div className="space-y-1.5 p-2.5">
        <span className="block h-1.5 w-3/4 rounded bg-clay/25" />
        <span className="block h-1.5 w-full rounded bg-clay/15" />
        <span className="block h-1.5 w-1/2 rounded bg-clay/25" />
      </div>
    </div>
  )
}

export function Sunburst({ className = '', color = '#E9A23B', size = 320 }) {
  const rays = Array.from({ length: 24 })
  return (
    <svg
      aria-hidden
      className={className}
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
    >
      {rays.map((_, i) => {
        const a = (i / rays.length) * Math.PI * 2
        const x1 = 100 + Math.cos(a) * 62
        const y1 = 100 + Math.sin(a) * 62
        const x2 = 100 + Math.cos(a) * (i % 2 ? 92 : 80)
        const y2 = 100 + Math.sin(a) * (i % 2 ? 92 : 80)
        return (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="5" strokeLinecap="round" />
        )
      })}
    </svg>
  )
}

// Rotating circular text badge with an amber center — the classic award-site
// "seal". Spins slowly, faster on hover. `id` must be unique per instance.
export function CircularBadge({
  text = 'OPEN TO WORK ✦ LET’S BUILD SOMETHING ✦ ',
  id = 'badge',
  size = 150,
  className = '',
  ...rest
}) {
  return (
    <div
      className={`pointer-events-auto relative ${className}`}
      style={{ width: size, height: size }}
      {...rest}
    >
      <svg viewBox="0 0 100 100" className="rotate-slow h-full w-full">
        <defs>
          <path id={id} d="M50,50 m-39,0 a39,39 0 1,1 78,0 a39,39 0 1,1 -78,0" fill="none" />
        </defs>
        <text className="fill-clay font-mono uppercase" style={{ fontSize: '7.6px', letterSpacing: '0.6px' }}>
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </svg>
      <span className="absolute inset-0 grid place-items-center">
        <span className="grid h-[46%] w-[46%] place-items-center rounded-full bg-amber text-ink">
          <svg viewBox="0 0 24 24" className="h-1/2 w-1/2" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </span>
    </div>
  )
}

// Framed grayscale photo with a coloured block peeking behind — collage style.
export function PhotoChip({ src, className = '', w = 150, r = -6, accent = '#E9A23B', style = {}, ...rest }) {
  return (
    <div aria-hidden className={`relative ${className}`} style={{ width: w, '--r': `${r}deg`, transform: `rotate(${r}deg)`, ...style }} {...rest}>
      <span
        className="absolute -inset-2 -z-10 rounded-xl"
        style={{ background: accent, transform: 'rotate(6deg)' }}
      />
      <img
        src={src}
        alt=""
        className="w-full rounded-xl border-[1.5px] border-clay object-cover shadow-[0_5px_0_0_#171512] [filter:grayscale(1)_contrast(1.05)]"
        style={{ aspectRatio: '1 / 1' }}
      />
    </div>
  )
}
