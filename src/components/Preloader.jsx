import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { REDUCE_MOTION } from '../lib/anim.js'

const words = ['design', 'build', 'ship', 'muhammed shan.']

// Full-screen intro: an ink curtain with a counter and cycling serif words,
// then the panels split and lift to reveal the bright paper hero.
export default function Preloader({ onDone }) {
  const root = useRef(null)
  const [count, setCount] = useState(0)
  const [word, setWord] = useState(words[0])

  useGSAP(
    () => {
      if (REDUCE_MOTION) {
        gsap.set(root.current, { display: 'none' })
        onDone?.()
        return
      }

      // Two hand-offs, kept separate so the page never double-loads:
      //  • reveal() → tells the hero to start animating in, fired as the curtain
      //    BEGINS lifting, so the hero reveals through the rising panels.
      //  • hide()   → removes the preloader once the panels have fully lifted.
      // Safety timeout forces both if rAF is throttled (e.g. a backgrounded tab).
      let revealed = false
      const reveal = () => {
        if (revealed) return
        revealed = true
        onDone?.()
      }
      let hidden = false
      const hide = () => {
        if (hidden) return
        hidden = true
        gsap.set(root.current, { display: 'none' })
      }
      const safety = setTimeout(() => {
        reveal()
        hide()
      }, 6000)

      const counter = { v: 0 }
      const tl = gsap.timeline()
      tl.to(counter, {
        v: 100,
        duration: 2.1,
        ease: 'power2.inOut',
        onUpdate: () => {
          const v = Math.round(counter.v)
          setCount(v)
          setWord(words[Math.min(words.length - 1, Math.floor((v / 100) * words.length))])
        },
      })
        .to('[data-pre="bar"]', { scaleX: 1, duration: 2.1, ease: 'power2.inOut' }, 0)
        .to('[data-pre="content"]', { yPercent: -110, opacity: 0, duration: 0.7, ease: 'power3.in' }, '+=0.15')
        .to(
          '[data-pre="panel"]',
          {
            yPercent: -100,
            duration: 1,
            ease: 'power4.inOut',
            stagger: 0.08,
            onStart: reveal,
            onComplete: () => {
              clearTimeout(safety)
              hide()
            },
          },
          '-=0.35'
        )
    },
    { scope: root }
  )

  return (
    <div ref={root} className="fixed inset-0 z-[10000] flex">
      {/* split panels */}
      <div className="pointer-events-none absolute inset-0 flex">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} data-pre="panel" className="h-full flex-1 bg-ink" />
        ))}
      </div>

      <div
        data-pre="content"
        className="relative z-10 flex w-full flex-col items-center justify-center"
      >
        <p
          className="mb-6 font-display text-4xl font-medium italic text-paper md:text-6xl"
          data-pre="word"
        >
          {word}
        </p>
        <div className="h-px w-40 overflow-hidden bg-paper/15 md:w-64">
          <div data-pre="bar" className="h-full w-full origin-left scale-x-0 bg-amber" />
        </div>
        <p className="mt-6 font-mono text-sm text-paper/40">
          {String(count).padStart(3, '0')} <span className="text-paper/25">/ 100</span>
        </p>
      </div>
    </div>
  )
}
