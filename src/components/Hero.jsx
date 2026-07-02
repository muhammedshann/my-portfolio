import { useRef, useEffect } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitChars } from '../lib/Split.jsx'
import { ArrowDown, Asterisk } from './Decor.jsx'
import { Keycap, WindowCard, PhotoChip } from './Collage.jsx'
import { REDUCE_MOTION, IS_TOUCH } from '../lib/anim.js'

gsap.registerPlugin(ScrollTrigger)

// Base variation for the display name — full optical size, wonky alternates.
const VAR_BASE = (w, soft = 0) => `'opsz' 144, 'wght' ${Math.round(w)}, 'SOFT' ${Math.round(soft)}, 'WONK' 1`

export default function Hero({ ready }) {
  const root = useRef(null)
  const nameRef = useRef(null)
  const tlRef = useRef(null)

  useGSAP(
    () => {
      if (REDUCE_MOTION) return

      // Reveal timeline is built PAUSED on mount. Its from/fromTo tweens hide the
      // hero elements immediately (immediateRender), so while the preloader is up
      // the hero is already hidden — no "full hero then re-animate" double load.
      const tl = gsap.timeline({ paused: true, defaults: { ease: 'power4.out' } })
      tl.from('[data-hero="eyebrow"] > *', { yPercent: 120, opacity: 0, stagger: 0.08, duration: 0.7 })
        .fromTo('[data-char]', { yPercent: 105 }, { yPercent: 0, duration: 1.1, stagger: 0.028 }, '-=0.35')
        .from('[data-hero="portrait-mask"]', { clipPath: 'inset(0 0 100% 0)', duration: 1.2, ease: 'power4.inOut' }, '-=1')
        .from('[data-hero="portrait-img"]', { scale: 1.3, duration: 1.4, ease: 'power3.out' }, '<')
        .from('[data-hero="arch"]', { scale: 0.6, opacity: 0, duration: 1, ease: 'back.out(1.5)' }, '-=1')
        .from('[data-hero="meta"] > *', { y: 24, opacity: 0, stagger: 0.1, duration: 0.7 }, '-=0.7')
        .from('[data-hero="cue"]', { opacity: 0, y: 12, duration: 0.6 }, '-=0.4')
        .from('[data-float]', { scale: 0.5, opacity: 0, stagger: 0.06, duration: 0.6, ease: 'back.out(1.7)' }, '-=1.1')
      tlRef.current = tl

      // depth parallax on floating collage pieces
      gsap.utils.toArray('[data-float]').forEach((el) => {
        const depth = parseFloat(el.dataset.float) || 1
        gsap.to(el, {
          yPercent: -30 * depth,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        })
      })

      // parallax on scroll
      gsap.to('[data-hero="portrait-wrap"]', {
        yPercent: -14,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('[data-hero="name"]', {
        yPercent: 22,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })

      if (!IS_TOUCH) {
        // SIGNATURE — kinetic variable type: letters near the cursor grow heavier
        // and softer (Fraunces wght/SOFT axes), so the name bends toward you.
        const chars = nameRef.current ? [...nameRef.current.querySelectorAll('[data-char]')] : []
        const onType = (e) => {
          chars.forEach((c) => {
            const r = c.getBoundingClientRect()
            const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2))
            const infl = Math.max(0, 1 - d / 260)
            c.style.fontVariationSettings = VAR_BASE(600 + infl * 300, infl * 70)
          })
        }
        window.addEventListener('mousemove', onType)

        // interactive 3D tilt: the portrait leans toward the cursor
        const mask = root.current.querySelector('[data-hero="portrait-mask"]')
        gsap.set(mask, { transformPerspective: 900, transformOrigin: 'center' })
        const rx = gsap.quickTo(mask, 'rotationX', { duration: 0.6, ease: 'power3' })
        const ry = gsap.quickTo(mask, 'rotationY', { duration: 0.6, ease: 'power3' })
        const onMove = (e) => {
          const r = mask.getBoundingClientRect()
          rx(-((e.clientY - (r.top + r.height / 2)) / r.height) * 9)
          ry(((e.clientX - (r.left + r.width / 2)) / r.width) * 9)
        }
        window.addEventListener('mousemove', onMove)
        return () => {
          window.removeEventListener('mousemove', onType)
          window.removeEventListener('mousemove', onMove)
        }
      }
    },
    { scope: root }
  )

  // play the reveal once the preloader hands off
  useEffect(() => {
    if (ready && !REDUCE_MOTION) tlRef.current?.play()
  }, [ready])

  return (
    <section
      id="top"
      ref={root}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-paper px-5 pb-6 pt-24 md:px-9"
    >
      <div className="pointer-events-none absolute inset-0 grid-light" />

      {/* floating collage — hidden on small screens to keep the hero calm.
          Outer wrapper = GSAP parallax + intro; inner sticker = CSS float,
          so the two never fight over `transform`. */}
      <div className="pointer-events-none absolute inset-0 z-[1] hidden lg:block">
        <div data-float="1.2" className="absolute left-[3%] top-[24%]">
          <PhotoChip src="/decor/keyboard.jpg" w={128} r={-8} className="float-slow" />
        </div>
        <div data-float="0.9" className="absolute left-[13%] top-[8%]">
          <PhotoChip src="/decor/retro-computer.jpg" w={116} r={9} accent="#7E9464" className="float-med" />
        </div>
        <div data-float="1.6" className="absolute left-[9%] top-[56%]">
          <Keycap label="⌘" r={-10} className="float-med" />
        </div>
        <div data-float="2" className="absolute left-[4%] top-[72%]">
          <Keycap label="/" size={44} r={8} className="float-slow" />
        </div>
        <div data-float="1.3" className="absolute right-[4%] top-[16%]">
          <WindowCard w={150} r={7} className="float-slow" />
        </div>
        <div data-float="1.8" className="absolute right-[9%] top-[62%]">
          <Keycap label="@" size={46} r={-8} className="float-med" />
        </div>
        <div data-float="1.5" className="absolute bottom-[12%] right-[15%]">
          <Keycap label="</>" size={54} r={6} className="float-slow" />
        </div>
      </div>

      {/* top eyebrow row */}
      <div
        data-hero="eyebrow"
        className="relative z-10 flex flex-wrap items-center justify-between gap-4 font-mono text-xs uppercase tracking-wider text-mutedL"
      >
        <span className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-sage" />
          </span>
          Open to opportunities
        </span>
        <span className="hidden md:block">Full&nbsp;Stack&nbsp;Developer · Creative&nbsp;Builder</span>
        <span>Est. Kerala, IN</span>
      </div>

      {/* name + arch portrait */}
      <div className="relative z-10 flex flex-1 items-center">
        <h1
          ref={nameRef}
          data-hero="name"
          className="pointer-events-none w-full font-display leading-[0.92] tracking-tightest text-ink xl:pl-16"
          style={{ fontSize: 'clamp(3.4rem, 13vw, 13rem)', fontVariationSettings: "'opsz' 144, 'wght' 600, 'SOFT' 0, 'WONK' 1" }}
        >
          <span className="block">
            <SplitChars text="muhammed" />
          </span>
          <span className="block text-amberDeep">
            <SplitChars text="shan." />
            <span className="ml-5 inline-block align-baseline font-serif text-[0.16em] italic tracking-normal text-mutedL">
              (full stack dev)
            </span>
          </span>
        </h1>

        {/* arch-framed portrait — a nod to Kerala architecture */}
        <div
          data-hero="portrait-wrap"
          className="absolute bottom-[-1vh] right-[1%] hidden w-[23vw] max-w-[340px] md:block"
        >
          <div
            data-hero="arch"
            className="absolute -bottom-3 -right-4 left-5 top-4 bg-amber"
            style={{ borderRadius: '999px 999px 1.2rem 1.2rem' }}
          />
          <div
            data-hero="portrait-mask"
            className="relative overflow-hidden ring-1 ring-ink/15"
            style={{ borderRadius: '999px 999px 1.2rem 1.2rem' }}
          >
            <img
              data-hero="portrait-img"
              src="/portrait.jpg"
              onError={(e) => {
                e.currentTarget.onerror = null
                e.currentTarget.src = '/portrait-placeholder.svg'
              }}
              alt="Muhammed Shan"
              width={420}
              height={520}
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
          <span className="mt-2 block text-right font-mono text-[10px] uppercase tracking-wider text-mutedL">
            [ 2026 — portfolio ]
          </span>
        </div>
      </div>

      {/* bottom meta row */}
      <div
        data-hero="meta"
        className="relative z-10 flex flex-col gap-6 border-t border-lineL pt-5 md:flex-row md:items-end md:justify-between"
      >
        <p className="max-w-md text-base leading-snug text-ink/75 md:text-lg">
          I build scalable web applications with{' '}
          <span className="font-serif italic text-indigo">Python, Django &amp; React</span> — pairing
          clean engineering with creative thinking.
        </p>

        <div className="flex items-center gap-8">
          <div className="hidden text-right sm:block">
            <p className="font-mono text-[11px] uppercase tracking-wider text-mutedL">Currently</p>
            <p className="text-ink/80">Freelance &amp; collaborations</p>
          </div>
          <div data-hero="cue" className="flex items-center gap-2 text-mutedL">
            <ArrowDown className="h-8 w-5 animate-bounce text-amberDeep" />
            <span className="font-mono text-[11px] uppercase tracking-wider">Scroll</span>
          </div>
        </div>
      </div>

      <Asterisk className="absolute left-[6%] top-[30%] hidden h-8 w-8 text-ink/15 md:block" />
    </section>
  )
}
