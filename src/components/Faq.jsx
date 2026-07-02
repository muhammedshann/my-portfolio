import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Keycap, WindowCard, Sunburst } from './Collage.jsx'
import { REDUCE_MOTION } from '../lib/anim.js'

gsap.registerPlugin(ScrollTrigger)

const items = [
  {
    q: 'How do you balance creativity with clean code?',
    a: "I treat them as one discipline, not a trade-off. A thoughtful interface and a well-structured codebase come from the same instinct — reduce everything to what's essential, then make the essential feel effortless. Creative ideas only ship if the engineering underneath is disciplined enough to support them.",
  },
  {
    q: 'How do you use AI in your development workflow?',
    a: 'AI is a fast collaborator, not a replacement for judgment. I lean on it for scaffolding, debugging, research and exploring approaches quickly — then keep architecture, product decisions and the final quality bar firmly human. It lets me spend more time on the parts that actually need taste.',
  },
  {
    q: 'How do you approach building a product from zero?',
    a: 'Plan for scale first, so the architecture can grow with the idea. Then execute in clean, shippable increments, release early to real users, and iterate on honest feedback. Research, testing and continuous refinement do the rest — the goal is a product people genuinely enjoy using.',
  },
  {
    q: 'What makes a digital experience feel memorable?',
    a: 'Speed, clarity, and small moments of delight. Motion and detail should serve the person using the product — guiding attention and rewarding interaction — never decorate for its own sake. Memorable products feel fast, intelligent and considered in the places most people overlook.',
  },
  {
    q: 'Are you open to freelance work or collaborations?',
    a: "Yes — I'm open to freelance projects, collaborations and full-time opportunities, and I work with people worldwide. If you have something in mind, the fastest way to start is a short message describing the problem you're trying to solve.",
  },
]

function Row({ item, i, open, onToggle }) {
  const isOpen = open === i
  return (
    <div data-faq="row" className="border-b border-lineL">
      <button
        onClick={() => onToggle(isOpen ? -1 : i)}
        data-cursor="link"
        className="group flex w-full items-center gap-6 py-6 text-left md:py-8"
        aria-expanded={isOpen}
      >
        <span className="font-mono text-xs text-mutedL transition-colors group-hover:text-amberDeep">
          {String(i + 1).padStart(2, '0')}
        </span>
        <span className="flex-1 font-display text-xl font-medium tracking-tighter2 text-clay transition-transform duration-300 ease-out group-hover:translate-x-1.5 md:text-3xl">
          {item.q}
        </span>
        <span
          className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-clay/25 text-clay transition-[transform,background-color,color] duration-300 ease-out ${
            isOpen ? 'rotate-45 bg-amber' : 'group-hover:bg-clay group-hover:text-bone'
          }`}
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12h14" strokeLinecap="round" />
          </svg>
        </span>
      </button>
      <div
        className="grid transition-[grid-template-rows] duration-500 ease-out"
        style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden">
          <p className="max-w-2xl pb-7 pl-10 text-base leading-relaxed text-clay/70 md:pb-9 md:text-lg">
            {item.a}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function Faq() {
  const root = useRef(null)
  const [open, setOpen] = useState(0)

  useGSAP(
    () => {
      if (REDUCE_MOTION) return
      gsap.from('[data-faq="row"]', {
        y: 30,
        opacity: 0,
        stagger: 0.08,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '[data-faq="list"]', start: 'top 82%' },
      })
    },
    { scope: root }
  )

  return (
    <section id="faq" ref={root} className="relative overflow-hidden bg-bone px-5 py-24 text-clay md:px-9 md:py-40">
      <div className="pointer-events-none absolute inset-0 grid-light" />

      {/* collage decor — kept in the left column gap + top corner, clear of text */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <div className="float-slow absolute right-[2%] top-[6%]">
          <WindowCard w={118} r={8} />
        </div>
        <div className="float-med absolute left-[20%] top-[54%]">
          <Keycap label="?" r={-10} />
        </div>
        <div className="float-slow absolute left-[7%] top-[72%]">
          <Keycap label="AI" size={48} r={7} />
        </div>
      </div>

      <div className="relative mx-auto max-w-[1500px]">
        <div className="mb-12 flex items-center justify-between font-mono text-xs uppercase tracking-wider text-mutedL">
          <span>(FAQ)</span>
          <span className="mx-6 h-px flex-1 bg-lineL" />
          <span>04 / 05</span>
        </div>

        <div className="grid gap-8 md:grid-cols-[0.62fr_1.38fr] md:gap-12">
          <div className="relative">
            <Sunburst className="pointer-events-none absolute -left-6 -top-10 hidden opacity-90 md:block" size={140} />
            <h2 className="relative font-display text-4xl font-semibold leading-[1.02] tracking-tightest md:text-6xl">
              Questions,
              <br />
              <span className="italic text-amberDeep">answered.</span>
            </h2>
            <p className="mt-6 max-w-xs text-base leading-relaxed text-clay/60">
              A little about how I think about creativity, building products, and working with AI.
            </p>
          </div>

          <div data-faq="list">
            {items.map((item, i) => (
              <Row key={i} item={item} i={i} open={open} onToggle={setOpen} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
