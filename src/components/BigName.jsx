import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { IS_TOUCH, REDUCE_MOTION } from '../lib/anim.js'

// Oversized footer signature. As the cursor sweeps across it, nearby letters
// lift, warm to turmeric AND grow heavier (Fraunces wght axis) — a kinetic
// type wave that follows the pointer. Simple hover fallback on touch.
export default function BigName({ text = 'muhammed shan.' }) {
  const root = useRef(null)

  useGSAP(
    () => {
      if (IS_TOUCH || REDUCE_MOTION) return
      const letters = gsap.utils.toArray(root.current.querySelectorAll('[data-l]'))
      const ySet = letters.map((l) => gsap.quickTo(l, 'y', { duration: 0.5, ease: 'power3' }))

      const onMove = (e) => {
        letters.forEach((l, i) => {
          const r = l.getBoundingClientRect()
          const cx = r.left + r.width / 2
          const infl = Math.max(0, 1 - Math.abs(e.clientX - cx) / 300)
          ySet[i](-infl * 44)
          l.style.fontVariationSettings = `'opsz' 144, 'wght' ${Math.round(480 + infl * 420)}, 'SOFT' ${Math.round(infl * 60)}, 'WONK' 1`
          l.style.color = infl > 0.5 ? '#C87E1B' : ''
        })
      }
      const reset = () => {
        letters.forEach((l, i) => {
          ySet[i](0)
          l.style.fontVariationSettings = ''
          l.style.color = ''
        })
      }

      const el = root.current
      el.addEventListener('mousemove', onMove)
      el.addEventListener('mouseleave', reset)
      return () => {
        el.removeEventListener('mousemove', onMove)
        el.removeEventListener('mouseleave', reset)
      }
    },
    { scope: root }
  )

  return (
    <div
      ref={root}
      data-cursor="link"
      className="flex w-full cursor-default select-none justify-between overflow-hidden pb-2 pt-6"
      style={{ fontVariationSettings: "'opsz' 144, 'wght' 480, 'SOFT' 0, 'WONK' 1" }}
    >
      {text.split('').map((ch, i) => (
        <span
          key={i}
          data-l
          className="inline-block origin-bottom font-display leading-[0.85] tracking-tightest text-clay transition-colors duration-200 will-change-transform hover:text-amberDeep"
          style={{ fontSize: 'clamp(2.1rem, 9.4vw, 11.5rem)', minWidth: ch === ' ' ? '0.28em' : undefined }}
        >
          {ch === ' ' ? ' ' : ch}
        </span>
      ))}
    </div>
  )
}
