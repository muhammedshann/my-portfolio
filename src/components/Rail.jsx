import { useEffect, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const sections = [
  { id: 'top', label: 'intro' },
  { id: 'about', label: 'about' },
  { id: 'work', label: 'work' },
  { id: 'approach', label: 'approach' },
  { id: 'faq', label: 'faq' },
  { id: 'contact', label: 'contact' },
]

// Side navigation rail (desktop) — a fixed index of the page that tracks the
// active section. Blend-inverted so it reads on both paper and indigo.
export default function Rail() {
  const [active, setActive] = useState('top')

  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: () => {
        const mid = window.scrollY + window.innerHeight / 2
        let current = 'top'
        sections.forEach((s) => {
          const el = document.getElementById(s.id)
          if (el && el.offsetTop <= mid) current = s.id
        })
        setActive(current)
      },
    })
    return () => st.kill()
  }, [])

  return (
    <nav
      aria-label="Section index"
      className="fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 mix-blend-difference xl:flex"
    >
      {sections.map((s, i) => {
        const isActive = active === s.id
        return (
          <a
            key={s.id}
            href={`#${s.id}`}
            data-cursor="link"
            className={`group flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-paper transition-opacity duration-300 ${
              isActive ? 'opacity-100' : 'opacity-35 hover:opacity-70'
            }`}
          >
            <span
              className={`h-px bg-paper transition-[width] duration-300 ${isActive ? 'w-6' : 'w-2.5'}`}
            />
            <span>{String(i + 1).padStart(2, '0')}</span>
            {/* label only when active — keeps the rail compact over content */}
            <span
              className={`overflow-hidden whitespace-nowrap transition-[max-width,opacity] duration-500 ${
                isActive ? 'max-w-[90px] opacity-100' : 'max-w-0 opacity-0'
              }`}
            >
              {s.label}
            </span>
          </a>
        )
      })}
    </nav>
  )
}
