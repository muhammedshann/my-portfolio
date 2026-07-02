import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { REDUCE_MOTION } from '../lib/anim.js'

gsap.registerPlugin(ScrollTrigger)

// Infinite marquee that speeds up with scroll velocity and flips direction with
// scroll direction. Renders `children` twice for a seamless -50% loop.
export default function Marquee({ children, baseSpeed = 20, reverse = false, className = '' }) {
  const track = useRef(null)

  useGSAP(
    () => {
      // duplicated content → travel exactly one copy (-50%) for a seamless loop
      const from = reverse ? -50 : 0
      const to = reverse ? 0 : -50
      if (REDUCE_MOTION) {
        gsap.set(track.current, { xPercent: from })
        return
      }

      const tween = gsap.fromTo(
        track.current,
        { xPercent: from },
        { xPercent: to, duration: baseSpeed, ease: 'none', repeat: -1 }
      )

      const st = ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          const v = self.getVelocity()
          const sign = v < 0 ? -1 : 1
          const boost = 1 + Math.min(6, Math.abs(v) / 200)
          gsap.to(tween, { timeScale: sign * boost, duration: 0.3, overwrite: true })
        },
      })
      return () => st.kill()
    },
    { scope: track }
  )

  return (
    <div className={`overflow-hidden ${className}`}>
      <div ref={track} className="flex w-max flex-nowrap will-change-transform">
        <div className="flex flex-nowrap items-center">{children}</div>
        <div className="flex flex-nowrap items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  )
}
