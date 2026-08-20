import { Linkedin, Mail, ExternalLink } from 'lucide-react'
import content from '../data/content.json'

const LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Portfolio', id: 'portfolio' },
  { label: 'Contact', id: 'contact' },
]

export default function Footer() {
  const { personalInfo } = content
  const year = new Date().getFullYear()

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="snap-footer relative bg-ink text-parchment-light/80 overflow-hidden">
      <div className="grain-overlay opacity-40" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid md:grid-cols-3 gap-10 items-start">
          <div>
            <p className="font-display text-2xl font-bold text-parchment-light">
              Pulkit<span className="text-gold">.</span>Vashistha
            </p>
            <p className="mt-3 text-sm max-w-xs leading-relaxed">
              AEM Certified Developer &amp; Adobe Experience Cloud Solutions Architect,
              crafting resilient digital experiences.
            </p>
          </div>

          <nav className="flex flex-col gap-2">
            <span className="text-xs tracking-[0.3em] text-gold-light/80 font-semibold mb-2">
              Navigate
            </span>
            {LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className="text-left text-sm hover:text-gold-light transition-colors w-fit"
              >
                {l.label}
              </button>
            ))}
          </nav>

          <div>
            <span className="text-xs tracking-[0.3em] text-gold-light/80 font-semibold mb-2 block">
              Elsewhere
            </span>
            <div className="flex items-center gap-3 mt-3">
              <a
                href={personalInfo.profiles.linkedIn}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full border border-parchment-light/20 flex items-center justify-center hover:bg-gold hover:text-ink hover:border-gold transition-colors"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={personalInfo.profiles.adobeCommunity}
                target="_blank"
                rel="noreferrer"
                aria-label="Adobe Experience League Community"
                className="w-10 h-10 rounded-full border border-parchment-light/20 flex items-center justify-center hover:bg-gold hover:text-ink hover:border-gold transition-colors"
              >
                <ExternalLink size={16} />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Email"
                className="w-10 h-10 rounded-full border border-parchment-light/20 flex items-center justify-center hover:bg-gold hover:text-ink hover:border-gold transition-colors"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-parchment-light/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-parchment-light/50">
          <p>&copy; {year} {personalInfo.name}. All rights reserved.</p>
          <p>Designed in the spirit of the Italian High Renaissance.</p>
        </div>
      </div>
    </footer>
  )
}
