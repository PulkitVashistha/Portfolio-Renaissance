import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useActiveSection } from '../hooks/useActiveSection'
import WrittenText from './WrittenText'

const LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Portfolio', id: 'portfolio' },
  { label: 'Contact', id: 'contact' },
]

export default function Nav({ ready }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(LINKS.map((l) => l.id))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 glass-panel !border-x-0 !border-t-0 transition-shadow duration-500 ${
        scrolled ? 'shadow-[0_8px_30px_-12px_rgba(35,26,19,0.35)]' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-28 py-3">
        <button onClick={() => go('home')} className="flex-none">
          <WrittenText
            as="span"
            text="Pulkit Vashistha"
            active={ready}
            delay={0.15}
            charDelay={0.045}
            className="font-signature font-bold text-5xl sm:text-6xl text-umber leading-[1.4]"
          />
        </button>

        <nav className="hidden md:flex items-center gap-10">
          {LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => go(link.id)}
              className={`relative text-sm tracking-wide font-medium transition-colors ${
                active === link.id ? 'text-gold-dark' : 'text-ink/70 hover:text-ink'
              }`}
            >
              {link.label}
              {active === link.id && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-2 left-0 right-0 h-[2px] bg-gold"
                />
              )}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => go('contact')}
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-gold/60 bg-ink text-parchment-light px-5 py-2.5 text-sm font-semibold tracking-wide hover:bg-gold hover:border-gold hover:text-ink transition-colors duration-300"
          >
            Work With Me
          </button>
          <button
            className="md:hidden text-ink"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-parchment-light border-t border-gold/30"
          >
            <div className="flex flex-col px-6 py-4 gap-4">
              {LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => go(link.id)}
                  className="text-left text-base tracking-wide text-ink/80"
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => go('contact')}
                className="mt-2 rounded-full bg-ink text-parchment-light px-5 py-3 text-sm font-semibold tracking-wide"
              >
                Work With Me
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
