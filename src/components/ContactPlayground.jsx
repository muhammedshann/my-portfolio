import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { Keycap, WindowCard, PhotoChip, CircularBadge } from './Collage.jsx'
import { REDUCE_MOTION, IS_TOUCH } from '../lib/anim.js'

// The interactive filler for the empty right side of Contact: a scattered
// sticker cluster that reacts to the cursor — each piece drifts by its own
// depth (parallax) and the whole thing tilts toward the pointer.
export default function ContactPlayground() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (IS_TOUCH || REDUCE_MOTION) return
      const items = gsap.utils.toArray('[data-p]')
      const setters = items.map((el) => ({
        x: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3' }),
        y: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3' }),
        depth: parseFloat(el.dataset.p) || 1,
      }))

      const onMove = (e) => {
        const r = root.current.getBoundingClientRect()
        const dx = (e.clientX - (r.left + r.width / 2)) / r.width
        const dy = (e.clientY - (r.top + r.height / 2)) / r.height
        setters.forEach((s) => {
          s.x(dx * 46 * s.depth)
          s.y(dy * 46 * s.depth)
        })
      }
      const reset = () => setters.forEach((s) => { s.x(0); s.y(0) })

      // drive from the whole footer so the cluster reacts before you reach it
      const zone = root.current.closest('footer') || window
      zone.addEventListener('mousemove', onMove)
      zone.addEventListener('mouseleave', reset)

      // entrance
      gsap.from(items, {
        scale: 0.5,
        opacity: 0,
        stagger: 0.08,
        duration: 0.7,
        ease: 'back.out(1.7)',
        scrollTrigger: { trigger: root.current, start: 'top 85%' },
      })

      return () => {
        zone.removeEventListener('mousemove', onMove)
        zone.removeEventListener('mouseleave', reset)
      }
    },
    { scope: root }
  )

  return (
    <div ref={root} className="pointer-events-none absolute right-0 top-[2%] hidden h-[66%] w-[46%] lg:block" aria-hidden>
      {/* rotating badge — the anchor */}
      <div data-p="0.5" className="absolute right-[16%] top-[30%]">
        <CircularBadge id="contact-seal" size={168} />
      </div>

      <div data-p="1.6" className="absolute left-[6%] top-[16%]">
        <PhotoChip src="/decor/code.jpg" w={124} r={-9} accent="#7E9464" className="float-slow" />
      </div>

      <div data-p="2.2" className="absolute left-[30%] top-[8%]">
        <Keycap label="⌘" r={-8} className="float-med" />
      </div>
      <div data-p="2.6" className="absolute left-[43%] top-[10%]">
        <Keycap label="K" size={46} r={9} className="float-slow" />
      </div>

      <div data-p="1.2" className="absolute right-[6%] top-[12%]">
        <WindowCard w={150} r={7} className="float-slow" />
      </div>

      <div data-p="2.4" className="absolute bottom-[24%] left-[10%]">
        <Keycap label="@" size={44} r={8} className="float-med" />
      </div>
      <div data-p="1.8" className="absolute bottom-[18%] right-[10%]">
        <Keycap label="</>" size={52} r={-7} className="float-slow" />
      </div>
    </div>
  )
}
