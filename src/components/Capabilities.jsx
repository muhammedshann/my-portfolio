import Marquee from './Marquee.jsx'
import { Asterisk } from './Decor.jsx'

const rowA = ['React', 'JavaScript', 'Django', 'Python', 'REST APIs', 'PostgreSQL', 'MongoDB', 'AWS']
const rowB = ['System Design', 'Tailwind CSS', 'Framer Motion', 'DRF', 'Git', 'Deployment', 'Clean Code', 'Architecture']

function Item({ label }) {
  return (
    <span className="flex items-center">
      <span className="whitespace-nowrap px-6 font-display text-4xl font-medium text-bone/85 md:px-8 md:text-6xl">
        {label}
      </span>
      <Asterisk className="h-4 w-4 shrink-0 text-amber md:h-5 md:w-5" />
    </span>
  )
}

export default function Capabilities() {
  return (
    <section className="relative overflow-hidden border-y border-lineD bg-night py-14 md:py-20">
      <div className="pointer-events-none absolute inset-0 grid-dark" />
      <div className="relative mx-auto mb-8 max-w-[1500px] px-5 md:px-9">
        <p className="font-mono text-xs uppercase tracking-wider text-mutedD">
          — Toolkit / things I build with
        </p>
      </div>
      <div className="flex flex-col gap-4">
        <Marquee baseSpeed={24}>
          {rowA.map((t) => (
            <Item key={t} label={t} />
          ))}
        </Marquee>
        <Marquee baseSpeed={30} reverse>
          {rowB.map((t) => (
            <Item key={t} label={t} />
          ))}
        </Marquee>
      </div>
    </section>
  )
}
