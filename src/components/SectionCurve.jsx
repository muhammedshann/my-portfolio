import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { REDUCE_MOTION } from '../lib/anim.js'

gsap.registerPlugin(ScrollTrigger)

// A curved transition between two sections: `topColor` (the section above) fills
// the corners; `bottomColor` (the section below) sweeps up as an arc. The arc
// morphs from flat → domed as it scrolls into view (GSAP tweens the path `d`),
// so the seam feels alive rather than static.
const FLAT = 'M0,200 L0,160 Q720,160 1440,160 L1440,200 Z'
const DOME = 'M0,200 L0,160 Q720,10 1440,160 L1440,200 Z'

export default function SectionCurve({ topColor, bottomColor }) {
  const root = useRef(null)

  useGSAP(
    () => {
      if (REDUCE_MOTION) return
      gsap.fromTo(
        root.current.querySelector('path'),
        { attr: { d: FLAT } },
        {
          attr: { d: DOME },
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top bottom',
            end: 'top 55%',
            scrub: true,
          },
        }
      )
    },
    { scope: root }
  )

  return (
    <div ref={root} className="relative w-full leading-[0]" style={{ background: topColor }} aria-hidden>
      <svg
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        className="block h-[11vw] max-h-[170px] min-h-[60px] w-full"
      >
        <path d={REDUCE_MOTION ? DOME : FLAT} fill={bottomColor} />
      </svg>
    </div>
  )
}
