import { useState } from 'react'
import { useLenis } from './lib/useLenis.js'
import { REDUCE_MOTION } from './lib/anim.js'
import Preloader from './components/Preloader.jsx'
import Cursor from './components/Cursor.jsx'
import Header from './components/Header.jsx'
import Rail from './components/Rail.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Capabilities from './components/Capabilities.jsx'
import Work from './components/Work.jsx'
import Approach from './components/Approach.jsx'
import Faq from './components/Faq.jsx'
import Contact from './components/Contact.jsx'
import SectionCurve from './components/SectionCurve.jsx'

// Three-act colour rhythm: paper opening → indigo night mid-act → bone close.
const PAPER = '#F4EFE4'
const NIGHT = '#131A43'
const BONE = '#EDE7D8'

export default function App() {
  useLenis()
  const [ready, setReady] = useState(REDUCE_MOTION)

  return (
    <>
      {!REDUCE_MOTION && <Preloader onDone={() => setReady(true)} />}
      <Cursor />
      <Header />
      <Rail />
      <main>
        <Hero ready={ready} />
        <SectionCurve topColor={PAPER} bottomColor={NIGHT} />
        <About />
        <Capabilities />
        <Work />
        <SectionCurve topColor={NIGHT} bottomColor={BONE} />
        <Approach />
        <Faq />
      </main>
      <Contact />
    </>
  )
}
