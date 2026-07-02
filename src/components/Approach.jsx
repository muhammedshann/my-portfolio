import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Keycap, WindowCard, PhotoChip } from './Collage.jsx'
import { REDUCE_MOTION } from '../lib/anim.js'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    n: '01',
    title: 'Plan for scale',
    body: 'Design the architecture with growth in mind so the solution keeps evolving as the business expands.',
    tint: '#C87E1B',
  },
  {
    n: '02',
    title: 'Execute efficiently',
    body: 'Turn the plan into clean, high-quality code and deliver functional features on schedule.',
    tint: '#7E9464',
  },
  {
    n: '03',
    title: 'Gather real feedback',
    body: 'Release early to real users and listen closely to their experience to refine the product.',
    tint: '#C93A2B',
  },
  {
    n: '04',
    title: 'Deliver excellence',
    body: 'Combine research, testing and continuous iteration to meet the highest standard — and delight.',
    tint: '#3D4FD0',
  },
]

export default function Approach() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (REDUCE_MOTION) return
      const cards = gsap.utils.toArray('[data-approach="card"]')

      // entrance: each card lifts + fades in as it enters
      cards.forEach((card) => {
        gsap.from(card, {
          y: 70,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 88%' },
        })
      })

      // sticky stack: a card only recedes as the NEXT card actually rises to
      // cover it — i.e. as that next card approaches its own stick line (~16vh),
      // not while it's still mid-screen. Tying the scrub to `top 16%` keeps the
      // fade in lockstep with the covering, so cards never sit faded in mid-air.
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return
        gsap.fromTo(
          card,
          { scale: 1, opacity: 1 },
          {
            scale: 0.93,
            opacity: 0.4,
            ease: 'none',
            scrollTrigger: {
              trigger: cards[i + 1],
              start: 'top 50%',
              end: 'top 16%',
              scrub: true,
            },
          }
        )
      })
    },
    { scope: root }
  )

  return (
    <section id="approach" ref={root} className="relative bg-bone px-5 pb-[10vh] pt-24 text-ink md:px-9">
      <div className="pointer-events-none absolute inset-0 grid-light" />

      {/* collage stickers in the side margins */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <div className="float-slow absolute left-[3%] top-[32%]">
          <PhotoChip src="/decor/code.jpg" w={116} r={-8} accent="#7E9464" />
        </div>
        <div className="float-med absolute bottom-[18%] left-[6%]">
          <Keycap label="⌥" r={8} />
        </div>
        <div className="float-slow absolute right-[4%] top-[24%]">
          <WindowCard w={140} r={8} />
        </div>
        <div className="float-med absolute bottom-[26%] right-[7%]">
          <Keycap label="⇧" size={46} r={-7} />
        </div>
      </div>

      <div className="relative mx-auto max-w-[1500px]">
        <div className="mb-4 flex items-center justify-between font-mono text-xs uppercase tracking-wider text-mutedL">
          <span>(Approach)</span>
          <span className="mx-6 h-px flex-1 bg-lineL" />
          <span>03 / 05</span>
        </div>
        <h2 className="mb-16 max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tightest md:text-6xl">
          A process built to ship products that <span className="italic text-amberDeep">last</span>.
        </h2>

        <div className="flex flex-col items-center gap-6">
          {steps.map((s, i) => (
            <div
              key={s.n}
              data-approach="card"
              className="sticky w-full origin-top will-change-transform"
              style={{ top: `calc(15vh + ${i * 14}px)` }}
            >
              <div className="mx-auto grid max-w-4xl gap-6 rounded-3xl border border-lineL bg-paper p-8 shadow-[0_14px_40px_rgba(23,21,18,0.08)] md:grid-cols-[auto_1fr] md:gap-12 md:p-14">
                <span
                  className="font-display text-6xl font-bold italic leading-none md:text-8xl"
                  style={{ color: s.tint }}
                >
                  {s.n}
                </span>
                <div className="flex flex-col justify-center">
                  <h3 className="font-display text-3xl font-semibold tracking-tighter2 md:text-5xl">
                    {s.title}
                  </h3>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/60 md:text-lg">
                    {s.body}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
