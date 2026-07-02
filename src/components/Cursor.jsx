import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { IS_TOUCH } from '../lib/anim.js'

// Custom cursor: a small dot that tracks instantly + a ring that lags behind.
// Grows and shows a label ("VIEW") over elements marked [data-cursor="view"];
// simply expands over links/buttons. Disabled on touch / coarse pointers.
export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const label = useRef(null)

  useEffect(() => {
    if (IS_TOUCH) return
    document.body.classList.add('has-cursor')

    const xTo = gsap.quickTo(ring.current, 'x', { duration: 0.5, ease: 'power3' })
    const yTo = gsap.quickTo(ring.current, 'y', { duration: 0.5, ease: 'power3' })
    const dxTo = gsap.quickTo(dot.current, 'x', { duration: 0.12, ease: 'power3' })
    const dyTo = gsap.quickTo(dot.current, 'y', { duration: 0.12, ease: 'power3' })

    let visible = false
    const move = (e) => {
      if (!visible) {
        visible = true
        gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.3 })
      }
      xTo(e.clientX)
      yTo(e.clientY)
      dxTo(e.clientX)
      dyTo(e.clientY)
    }

    const enterView = () => {
      gsap.to(ring.current, { scale: 2.6, backgroundColor: '#E9A23B', borderColor: '#E9A23B', duration: 0.35, ease: 'power3.out' })
      gsap.to(dot.current, { scale: 0, duration: 0.2 })
      gsap.to(label.current, { opacity: 1, scale: 1, duration: 0.3 })
    }
    const enterLink = () => {
      gsap.to(ring.current, { scale: 1.9, duration: 0.35, ease: 'power3.out' })
    }
    const leave = () => {
      // neutral mid-gray ring reads on both paper and indigo sections
      gsap.to(ring.current, { scale: 1, backgroundColor: 'transparent', borderColor: 'rgba(125,125,145,0.65)', duration: 0.35, ease: 'power3.out' })
      gsap.to(dot.current, { scale: 1, duration: 0.2 })
      gsap.to(label.current, { opacity: 0, scale: 0.6, duration: 0.2 })
    }

    const bind = () => {
      document.querySelectorAll('[data-cursor="view"]').forEach((el) => {
        el.addEventListener('mouseenter', enterView)
        el.addEventListener('mouseleave', leave)
      })
      document.querySelectorAll('a:not([data-cursor]), button:not([data-cursor]), [data-cursor="link"]').forEach((el) => {
        el.addEventListener('mouseenter', enterLink)
        el.addEventListener('mouseleave', leave)
      })
    }
    // bind after first paint so dynamic nodes exist
    const t = setTimeout(bind, 400)
    window.addEventListener('mousemove', move)

    return () => {
      clearTimeout(t)
      window.removeEventListener('mousemove', move)
      document.body.classList.remove('has-cursor')
    }
  }, [])

  if (IS_TOUCH) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block" aria-hidden>
      <div
        ref={ring}
        className="absolute left-0 top-0 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#7d7d91]/70 opacity-0"
      >
        <span
          ref={label}
          className="scale-50 font-mono text-[9px] font-bold uppercase tracking-wider text-ink opacity-0"
        >
          View
        </span>
      </div>
      <div
        ref={dot}
        className="absolute left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber opacity-0"
      />
    </div>
  )
}
