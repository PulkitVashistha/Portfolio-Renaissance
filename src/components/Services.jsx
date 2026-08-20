import { motion } from 'framer-motion'
import {
  LayoutTemplate,
  Workflow,
  Share2,
  RefreshCw,
  Target,
  ServerCog,
} from 'lucide-react'

const SERVICES = [
  {
    icon: LayoutTemplate,
    title: 'AEM Architecture & Development',
    desc: 'End-to-end AEM & AEMaaCS builds — templates, experience fragments, Sling Models and Servlets at scale.',
  },
  {
    icon: Workflow,
    title: 'AEP & Journey Optimizer',
    desc: 'AEP schemas, Profiles & Audiences (CDP), and AJO orchestration for real-time, personalized campaigns.',
  },
  {
    icon: Share2,
    title: 'Headless & Frontend Integration',
    desc: 'GraphQL-driven headless AEM with React & Vue SPA integration — search, journeys, commerce.',
  },
  {
    icon: RefreshCw,
    title: 'Content Migration & Automation',
    desc: 'Excel/API-driven migration tooling, multithreaded workflows and OSGi services that move content safely.',
  },
  {
    icon: Target,
    title: 'Personalization & Analytics',
    desc: 'Adobe Target, Campaign Standard and Analytics wired together for measurable, personalized experiences.',
  },
  {
    icon: ServerCog,
    title: 'Dispatcher, SEO & Go-Live',
    desc: 'Dispatcher configuration, CDN setup and SEO-tuned URLs, working with DevOps for a resilient launch.',
  },
]

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.14 },
  },
}

const card = {
  hidden: { opacity: 0, y: 90, scale: 0.8, rotate: -3, filter: 'blur(14px)' },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotate: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Services() {
  return (
    <section
      id="services"
      className="snap-section relative min-h-screen lg:h-screen w-full flex flex-col justify-center pt-20 pb-6"
    >
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 w-full">
        <div className="relative glass-panel-dark text-parchment-light rounded-[2rem] overflow-hidden p-6 sm:p-8 md:p-10 shadow-relic/30">
          <div className="absolute inset-0 grain-overlay opacity-60" />
          <div
            className="absolute -top-40 -right-40 w-[32rem] h-[32rem] rounded-full blur-[120px] opacity-20"
            style={{ background: 'radial-gradient(closest-side, #D8B15C, transparent 70%)' }}
          />

          <div className="relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <span className="tracking-[0.3em] text-xs text-gold-light font-semibold">
                Services
              </span>
              <h2 className="rule-flourish font-display text-2xl sm:text-3xl md:text-4xl font-bold mt-2">
                How I can help your platform
              </h2>
              <p className="mt-3 text-parchment-light/85 text-sm md:text-base">
                Full-lifecycle Adobe Experience Cloud engagements, from architecture to
                production readiness.
              </p>
            </motion.div>

            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: false, amount: 0.15 }}
              className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4"
            >
              {SERVICES.map((s) => {
                const Icon = s.icon
                return (
                  <motion.div
                    key={s.title}
                    variants={card}
                    whileHover={{ y: -6, borderColor: '#D8B15C' }}
                    className="group relative rounded-xl border border-parchment-light/20 bg-parchment-light/[0.06] p-4 transition-colors duration-300"
                  >
                    <div className="w-9 h-9 rounded-lg bg-gold/15 border border-gold/40 flex items-center justify-center text-gold-light group-hover:bg-gold group-hover:text-ink transition-colors duration-300">
                      <Icon size={17} strokeWidth={1.75} />
                    </div>
                    <h3 className="mt-3 font-display text-base font-semibold leading-tight">
                      {s.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-snug text-parchment-light/85 line-clamp-3">
                      {s.desc}
                    </p>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
