import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useRef } from 'react'
import content from '../data/content.json'

const clean = (s = '') => s.replace(/\[cite:\s*\d+\]/g, '').trim()

function Counter({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const motionVal = useMotionValue(0)
  const spring = useSpring(motionVal, { duration: 1.4, bounce: 0 })

  useEffect(() => {
    if (inView) motionVal.set(to)
  }, [inView, to, motionVal])

  const displayRef = useRef(null)
  useEffect(() => {
    return spring.on('change', (v) => {
      if (displayRef.current) displayRef.current.textContent = Math.round(v) + suffix
    })
  }, [spring, suffix])

  return (
    <span ref={ref}>
      <span ref={displayRef}>0{suffix}</span>
    </span>
  )
}

const stats = [
  { value: 6, suffix: '.5+', label: 'Years in Adobe Cloud' },
  { value: 4, suffix: '', label: 'Enterprise Domains' },
  { value: 3, suffix: '', label: 'Adobe Certifications' },
  { value: 50, suffix: 'k+', label: 'Pages Migrated' },
]

export default function About() {
  const { personalInfo, education } = content
  const summary = clean(personalInfo.summary)

  return (
    <section
      id="about"
      className="snap-section relative min-h-screen lg:h-screen w-full overflow-hidden flex flex-col justify-center pt-20 pb-6"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full">
        <div className="grid lg:grid-cols-[1.3fr_9rem_0.7fr] gap-6 lg:gap-5 lg:items-stretch">
          {/* Title + text content — left, widened to close the gap to the herald */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="card-bg p-8 sm:p-10 md:p-12 lg:h-[75vh] lg:max-h-[750px] flex flex-col justify-center"
          >
            <span className="tracking-[0.3em] text-xs text-gold-dark font-semibold">
              About Me
            </span>
            <h2 className="rule-flourish font-display text-2xl sm:text-3xl md:text-4xl font-bold text-ink mt-2">
              A craftsman of Adobe Experience Cloud
            </h2>

            <p className="mt-5 text-sm md:text-base text-umber leading-relaxed">{summary}</p>

            <div className="mt-6 border-t border-ink/10 pt-5">
              <h3 className="text-[11px] tracking-[0.28em] text-gold-dark font-semibold mb-2">
                Education
              </h3>
              <ul className="space-y-1.5">
                {education.map((ed, i) => (
                  <motion.li
                    key={ed.degree}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.5, delay: i * 0.12 }}
                    className="flex flex-col sm:flex-row sm:items-baseline sm:gap-2 text-sm"
                  >
                    <span className="font-semibold text-ink">{clean(ed.degree)}</span>
                    <span className="text-xs text-umber/80">
                      {clean(ed.institution)}
                      {ed.location ? `, ${clean(ed.location)}` : ''}
                      {ed.period ? ` — ${clean(ed.period)}` : ''}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Stat cards — their own column, stacked vertically along the
              text card's right margin. Never overlaps the text or the
              herald figure since each has its own grid track. */}
          <div className="order-2 lg:order-none grid grid-cols-2 lg:flex lg:flex-col gap-3 lg:gap-4 lg:justify-center lg:h-[75vh] lg:max-h-[750px]">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, x: 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.55, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ x: -3 }}
                className="glass-chip rounded-lg px-2 py-2.5 text-center"
              >
                <div className="font-display text-lg sm:text-xl font-bold text-gold-dark [text-shadow:0_1px_10px_rgba(251,248,240,0.7)]">
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <p className="mt-0.5 text-[8px] sm:text-[9px] tracking-wide text-ink/80 leading-tight [text-shadow:0_1px_8px_rgba(251,248,240,0.7)]">
                  {s.label}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Herald — right, plain figure, nothing overlaid on it */}
          <div className="relative order-first lg:order-none h-[52vh] sm:h-[62vh] lg:h-[75vh] lg:max-h-[750px]">
            <div className="relative h-full aspect-[1100/1640] mx-auto lg:mx-0 lg:ml-auto">
              <div
                className="absolute inset-0 blur-[80px] opacity-30 scale-90"
                style={{
                  background: 'radial-gradient(closest-side, #8A6423, transparent 75%)',
                }}
                aria-hidden="true"
              />
              <img
                src="/images/renaissance-art-1.png"
                alt="Classical messenger figure in blue and gold, extending a hand bearing the numbers below"
                className="relative w-full h-full object-contain drop-shadow-relic"
                draggable={false}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
