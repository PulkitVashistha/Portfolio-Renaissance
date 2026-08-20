import { useEffect, useState } from 'react'
import Loader from './components/Loader'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Tools from './components/Tools'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'

/**
 * The fresco stays fixed behind every section (rather than scrolling away
 * after the hero) so the whole site reads as one continuous wall of the
 * same gallery. Sections lay translucent "glass" panels on top of it for
 * legibility instead of covering it with solid color.
 */
function FrescoBackdrop() {
  return (
    <div className="fixed inset-0 -z-10" aria-hidden="true">
      <img
        src="/images/background.png"
        alt=""
        className="w-full h-full object-cover object-[center_28%]"
        draggable={false}
      />
      <div className="absolute inset-0 bg-parchment-light/30" />
      <div className="absolute inset-0 bg-gradient-to-b from-parchment-light/10 via-transparent to-ink/10" />
      <div className="grain-overlay" />
    </div>
  )
}

export default function App() {
  // Hero's entrance is gated on this rather than a hardcoded delay, so it
  // fires the instant the loader hands off — whether that's 3.15s after
  // mount (first load) or however long a slow connection takes.
  const [loaderDone, setLoaderDone] = useState(false)

  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.slice(1)
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'auto', block: 'start' })
      })
    }
  }, [])

  return (
    <div className="relative">
      <Loader onDone={() => setLoaderDone(true)} />
      <FrescoBackdrop />
      <Nav ready={loaderDone} />
      <main>
        <Hero ready={loaderDone} />
        <About />
        <Services />
        <Experience />
        <Projects />
        <Tools />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
