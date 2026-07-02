import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Arrow } from './Decor.jsx'
import { Keycap } from './Collage.jsx'
import { REDUCE_MOTION, IS_TOUCH } from '../lib/anim.js'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    idx: '01',
    year: '2026',
    name: 'EduFlow',
    tag: 'Education · SaaS',
    desc: 'An educational productivity ecosystem — smart notes, AI assistance, real-time community, habit tracking and payments.',
    tech: ['Django', 'React', 'PostgreSQL', 'Razorpay'],
    img: '/projects/eduflow.jpg',
    href: 'https://fresheasy.online',
  },
  {
    idx: '02',
    year: '2025',
    name: 'Fresh Easy',
    tag: 'E-commerce',
    desc: 'A full-scale e-commerce platform managing the complete order lifecycle, payments and dynamic inventory.',
    tech: ['Django', 'PostgreSQL', 'Razorpay', 'Tailwind'],
    img: '/projects/fresheasy.jpg',
    href: 'https://github.com/muhammedshann/fresheasy.git',
  },
  {
    idx: '03',
    year: '2025',
    name: 'Echo Note',
    tag: 'AI · Audio',
    desc: 'AI-powered speech-to-text built on OpenAI Whisper — fast, accurate, low-latency transcription.',
    tech: ['Django', 'React', 'OpenAI', 'Whisper'],
    img: '/projects/echonote.jpg',
    href: 'https://github.com/muhammedshann/echo-note',
  },
  {
    idx: '04',
    year: '2024',
    name: 'WhereIsMyMenu',
    tag: 'Product · UX',
    desc: 'QR-based restaurant discovery and digital menu platform that upgrades the dining experience.',
    tech: ['React', 'Node.js', 'MongoDB', 'Express'],
    img: '/projects/whereismymenu.jpg',
    href: 'https://whereismymenu.muhammedshan.info',
  },
  {
    idx: '05',
    year: '2024',
    name: 'Findiff',
    tag: 'Developer Tool',
    desc: 'An AI Git commit-message generator that reads staged changes across multiple AI providers.',
    tech: ['Node.js', 'CLI', 'OpenAI', 'Gemini'],
    img: '/projects/findiff.jpg',
    href: 'https://npmjs.com/package/findiff',
  },
]

function Card({ p, horizontal }) {
  return (
    <a
      href={p.href}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="view"
      data-work="card"
      className={`group relative flex shrink-0 flex-col ${
        horizontal ? 'w-[86vw] sm:w-[62vw] md:w-[44vw] lg:w-[38vw]' : 'w-full'
      }`}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface ring-1 ring-lineD">
        <img
          src={p.img}
          alt={p.name}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span
          className="absolute bottom-2 left-4 font-display text-6xl font-bold italic leading-none text-paper md:text-7xl"
          style={{ textShadow: '0 2px 22px rgba(0,0,0,0.5)' }}
        >
          {p.idx}
        </span>
        <span className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-amber text-night opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <Arrow className="h-5 w-5" />
        </span>
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-3xl font-semibold tracking-tighter2 text-bone md:text-4xl">
            {p.name}
          </h3>
          <p className="mt-1 font-mono text-xs uppercase tracking-wider text-amber">{p.tag}</p>
        </div>
        <span className="font-mono text-xs text-mutedD">{p.year}</span>
      </div>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-bone/60">{p.desc}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {p.tech.map((t) => (
          <span key={t} className="rounded-full border border-lineD px-3 py-1 font-mono text-[11px] text-bone/60">
            {t}
          </span>
        ))}
      </div>
    </a>
  )
}

export default function Work() {
  const root = useRef(null)
  const track = useRef(null)
  const horizontal = !IS_TOUCH && !REDUCE_MOTION

  useGSAP(
    () => {
      if (!horizontal) return

      const getTotal = () => track.current.scrollWidth - window.innerWidth + window.innerWidth * 0.1

      const tween = gsap.to(track.current, {
        x: () => -getTotal(),
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => '+=' + getTotal(),
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      // progress bar tied to the same range
      gsap.to('[data-work="prog"]', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => '+=' + getTotal(),
          scrub: true,
        },
      })

      return () => tween.kill()
    },
    { scope: root }
  )

  return (
    <section id="work" ref={root} className="relative overflow-hidden bg-night">
      <div className="pointer-events-none absolute inset-0 z-0 grid-dark" />

      {/* collage stickers in the top corners, clear of the cards */}
      <div className="pointer-events-none absolute inset-0 z-[2] hidden lg:block">
        <div className="float-slow absolute left-[3%] top-[10%]">
          <Keycap label="←" size={46} r={-8} />
        </div>
        <div className="float-med absolute right-[3%] top-[12%]">
          <Keycap label="→" size={46} r={8} />
        </div>
      </div>

      {horizontal ? (
        <div className="flex h-[100svh] flex-col justify-center">
          <div
            ref={track}
            className="flex items-center gap-6 px-5 will-change-transform md:gap-10 md:px-9"
          >
            {/* intro panel */}
            <div className="flex w-[80vw] shrink-0 flex-col justify-center md:w-[36vw]">
              <p className="font-mono text-xs uppercase tracking-wider text-mutedD">(Selected Work)</p>
              <h2 className="mt-4 font-display text-5xl font-semibold leading-[0.95] tracking-tightest text-bone md:text-7xl">
                Things I've
                <br />
                <span className="text-amber">shipped.</span>
              </h2>
              <p className="mt-6 max-w-xs text-bone/60">
                Five projects across products, AI and developer tools. Scroll to explore →
              </p>
              <p className="mt-8 font-mono text-xs text-mutedD">02 / 05</p>
            </div>

            {projects.map((p) => (
              <Card key={p.name} p={p} horizontal />
            ))}

            {/* outro panel */}
            <a
              href="https://github.com/muhammedshann"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="link"
              className="group flex w-[70vw] shrink-0 flex-col justify-center md:w-[28vw]"
            >
              <h3 className="font-display text-4xl font-semibold leading-tight tracking-tighter2 text-bone md:text-5xl">
                More on
                <br />
                <span className="inline-flex items-center gap-3 text-amber">
                  GitHub
                  <Arrow className="h-8 w-8 transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-1" />
                </span>
              </h3>
              <p className="mt-4 font-mono text-xs text-mutedD">github.com/muhammedshann</p>
            </a>
          </div>

          {/* horizontal progress */}
          <div className="mx-auto mt-2 h-px w-[90%] max-w-[1400px] bg-lineD">
            <div data-work="prog" className="h-full w-full origin-left scale-x-0 bg-amber" />
          </div>
        </div>
      ) : (
        // touch / reduced-motion fallback: vertical stack
        <div className="px-5 py-24 md:px-9">
          <div className="mx-auto max-w-[1500px]">
            <p className="font-mono text-xs uppercase tracking-wider text-mutedD">(Selected Work) — 02 / 05</p>
            <h2 className="mb-12 mt-4 font-display text-5xl font-semibold tracking-tightest text-bone">
              Things I've <span className="text-amber">shipped.</span>
            </h2>
            <div className="grid gap-12 sm:grid-cols-2">
              {projects.map((p) => (
                <Card key={p.name} p={p} horizontal={false} />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
