import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const nav = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Approach', href: '#approach' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

// Live time in Kerala (IST, UTC+5:30) — a small mono detail that says "here I am".
function useISTClock() {
  const [t, setT] = useState('')
  useEffect(() => {
    const tick = () => {
      const now = new Date()
      const ist = new Date(now.getTime() + (now.getTimezoneOffset() + 330) * 60000)
      const hh = String(ist.getHours()).padStart(2, '0')
      const mm = String(ist.getMinutes()).padStart(2, '0')
      const ss = String(ist.getSeconds()).padStart(2, '0')
      setT(`${hh}:${mm}:${ss}`)
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return t
}

// The header floats over both paper and indigo sections, so its pieces are
// either self-coloured (turmeric chip, ink pill) or blend-inverted (wordmark,
// clock) to stay legible everywhere.
export default function Header() {
  const bar = useRef(null)
  const headerEl = useRef(null)
  const time = useISTClock()

  useEffect(() => {
    // hide the bar on scroll-down, reveal on scroll-up (interruptible tween)
    const show = gsap
      .from(headerEl.current, { yPercent: -130, paused: true, duration: 0.35, ease: 'power2.out' })
      .progress(1)

    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`
        if (self.direction === -1 || self.scroll() < 200) show.play()
        else show.reverse()
      },
    })
    return () => st.kill()
  }, [])

  return (
    <>
      {/* scroll progress */}
      <div className="fixed inset-x-0 top-0 z-[60] h-[3px] bg-transparent">
        <div ref={bar} className="h-full w-full origin-left scale-x-0 bg-amber" />
      </div>

      <header ref={headerEl} className="fixed inset-x-0 top-0 z-50 will-change-transform">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 py-5 md:px-9">
          <a href="#top" className="flex items-center gap-2" data-cursor="link">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-amber font-display text-sm font-bold italic text-ink">
              m
            </span>
            <span className="hidden font-mono text-xs uppercase tracking-widest text-paper mix-blend-difference sm:block">
              Muhammed Shan
            </span>
          </a>

          <nav className="hidden items-center gap-1 rounded-full border border-paper/10 bg-ink/90 p-1 backdrop-blur-md md:flex">
            {nav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                data-cursor="link"
                className="rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-paper/60 transition-colors hover:bg-paper hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 font-mono text-xs text-paper mix-blend-difference">
            <span className="hidden opacity-60 sm:inline">KOCHI</span>
            <span className="tabular-nums">{time}</span>
          </div>
        </div>
      </header>
    </>
  )
}
