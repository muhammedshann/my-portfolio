import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Marquee from './Marquee.jsx'
import BigName from './BigName.jsx'
import ContactPlayground from './ContactPlayground.jsx'
import { SplitChars } from '../lib/Split.jsx'
import { Arrow, Asterisk } from './Decor.jsx'
import { REDUCE_MOTION, IS_TOUCH } from '../lib/anim.js'

gsap.registerPlugin(ScrollTrigger)

const socials = [
  { label: 'Email', value: 'muhammedshan930o@gmail.com', href: 'mailto:muhammedshan930o@gmail.com' },
  { label: 'GitHub', value: 'github.com/muhammedshann', href: 'https://github.com/muhammedshann' },
  { label: 'LinkedIn', value: 'linkedin.com/in/muhammedshan-', href: 'https://linkedin.com/in/muhammedshan-' },
]

export default function Contact() {
  const root = useRef(null)
  const magnet = useRef(null)

  useGSAP(
    () => {
      if (!REDUCE_MOTION) {
        gsap.fromTo(
          '[data-cta] [data-char]',
          { yPercent: 105 },
          {
            yPercent: 0,
            stagger: 0.02,
            duration: 1,
            ease: 'power4.out',
            scrollTrigger: { trigger: '[data-cta]', start: 'top 80%' },
          }
        )
        gsap.from('[data-contact="row"]', {
          y: 30,
          opacity: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: '[data-contact="rows"]', start: 'top 85%' },
        })
      }

      // magnetic button
      if (!IS_TOUCH && !REDUCE_MOTION && magnet.current) {
        const el = magnet.current
        const xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3' })
        const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3' })
        const move = (e) => {
          const r = el.getBoundingClientRect()
          xTo((e.clientX - (r.left + r.width / 2)) * 0.4)
          yTo((e.clientY - (r.top + r.height / 2)) * 0.4)
        }
        const reset = () => {
          xTo(0)
          yTo(0)
        }
        el.addEventListener('mousemove', move)
        el.addEventListener('mouseleave', reset)
        return () => {
          el.removeEventListener('mousemove', move)
          el.removeEventListener('mouseleave', reset)
        }
      }
    },
    { scope: root }
  )

  return (
    <footer id="contact" ref={root} className="relative overflow-hidden bg-bone text-clay">
      <div className="pointer-events-none absolute inset-0 grid-light" />

      {/* marquee */}
      <div className="border-y border-lineL py-5">
        <Marquee baseSpeed={26}>
          {["Let's build something", 'Available for freelance', 'Say hello'].map((t) => (
            <span key={t} className="flex items-center">
              <span className="px-6 font-display text-2xl font-medium md:text-4xl">{t}</span>
              <Asterisk className="h-5 w-5 text-amberDeep" />
            </span>
          ))}
        </Marquee>
      </div>

      <div className="relative mx-auto max-w-[1500px] px-5 py-24 md:px-9 md:py-36">
        <ContactPlayground />
        <div className="mb-6 flex items-center justify-between font-mono text-xs uppercase tracking-wider text-mutedL">
          <span>(Contact)</span>
          <span>05 / 05</span>
        </div>

        <p className="mb-8 max-w-xl text-lg text-clay/70">
          Have a project in mind, or just want to say hello? I'm always open to freelance work,
          collaborations and exciting opportunities.
        </p>

        <h2
          data-cta
          className="font-display leading-[0.88] tracking-tightest"
          style={{
            fontSize: 'clamp(2.8rem, 11.5vw, 11.5rem)',
            fontVariationSettings: "'opsz' 144, 'wght' 620, 'SOFT' 0, 'WONK' 1",
          }}
        >
          <span className="block">
            <SplitChars text="let's" charClass="text-clay" />
          </span>
          <span className="block">
            <SplitChars text="talk." charClass="text-amberDeep" />
          </span>
        </h2>

        <a
          ref={magnet}
          href="mailto:muhammedshan930o@gmail.com"
          data-cursor="link"
          className="mt-12 inline-flex items-center gap-3 rounded-full bg-ink px-8 py-4 text-base font-medium text-paper will-change-transform"
        >
          Start a conversation
          <Arrow className="h-4 w-4" />
        </a>

        <div
          data-contact="rows"
          className="mt-20 grid gap-10 border-t border-lineL pt-12 md:grid-cols-3"
        >
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="link"
              data-contact="row"
              className="group flex items-center justify-between border-b border-lineL pb-4"
            >
              <div>
                <p className="mb-1 font-mono text-[11px] uppercase tracking-wider text-mutedL">
                  {s.label}
                </p>
                <p className="link-underline inline-block text-base transition-colors group-hover:text-amberDeep md:text-lg">
                  {s.value}
                </p>
              </div>
              <Arrow className="h-5 w-5 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-2 font-mono text-xs text-mutedL md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Muhammed Shan</p>
          <p>Kerala, India · 9.9312° N, 76.2673° E</p>
          <p>Available worldwide</p>
        </div>
      </div>

      {/* oversized interactive signature */}
      <div className="relative border-t border-lineL px-3 pb-6 pt-8">
        <BigName text="muhammed shan." />
      </div>
    </footer>
  )
}
