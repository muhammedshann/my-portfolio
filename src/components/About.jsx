import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Keycap, WindowCard } from './Collage.jsx'
import { REDUCE_MOTION } from '../lib/anim.js'

gsap.registerPlugin(ScrollTrigger)

// Statement is chunked so specific phrases can be tinted amber as they reveal.
const chunks = [
  { t: 'I combine clean engineering with creative thinking to build ', amber: false },
  { t: 'products people genuinely enjoy using', amber: true },
  { t: ' — from responsive interfaces to scalable backends, executed with intention.', amber: false },
]

const facts = [
  { k: 'Based in', v: 'Kerala, India' },
  { k: 'Role', v: 'Full Stack Developer' },
  { k: 'Stack', v: 'React · Django · Python' },
  { k: 'Working', v: 'Worldwide / Remote' },
]

export default function About() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (REDUCE_MOTION) return

      gsap.fromTo(
        '[data-word]',
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.4,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-about="statement"]',
            start: 'top 80%',
            end: 'bottom 65%',
            scrub: true,
          },
        }
      )

      gsap.from('[data-about="fact"]', {
        y: 26,
        opacity: 0,
        stagger: 0.08,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: { trigger: '[data-about="facts"]', start: 'top 88%' },
      })
    },
    { scope: root }
  )

  return (
    <section id="about" ref={root} className="relative bg-night px-5 py-24 text-bone md:px-9 md:py-40">
      <div className="pointer-events-none absolute inset-0 grid-dark" />

      {/* collage stickers */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <div className="float-slow absolute right-[5%] top-[12%]">
          <WindowCard w={128} r={7} />
        </div>
        <div className="float-med absolute bottom-[24%] right-[16%]">
          <Keycap label="{ }" size={48} r={-8} />
        </div>
      </div>

      <div className="relative mx-auto max-w-[1500px]">
        <div className="mb-12 flex items-center justify-between font-mono text-xs uppercase tracking-wider text-mutedD">
          <span>(About)</span>
          <span className="mx-6 h-px flex-1 bg-lineD" />
          <span>01 / 05</span>
        </div>

        <p
          data-about="statement"
          className="max-w-6xl font-display text-3xl font-medium leading-[1.22] tracking-tighter2 md:text-[3.4rem] md:leading-[1.16]"
        >
          {chunks.flatMap((c, ci) =>
            c.t.split(' ').map((w, wi) => (
              <span key={`${ci}-${wi}`} data-word className={`inline-block ${c.amber ? 'text-amber' : ''}`}>
                {w}
                &nbsp;
              </span>
            ))
          )}
        </p>

        <div
          data-about="facts"
          className="mt-16 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-lineD pt-12 md:grid-cols-4"
        >
          {facts.map((f) => (
            <div key={f.k} data-about="fact">
              <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-mutedD">{f.k}</p>
              <p className="text-lg md:text-xl">{f.v}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
