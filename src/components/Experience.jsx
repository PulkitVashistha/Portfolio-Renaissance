import { motion } from 'framer-motion'
import { Briefcase, MapPin } from 'lucide-react'
import content from '../data/content.json'
import ParallaxFigure from './ParallaxFigure'

const clean = (s = '') => s.replace(/\[cite:\s*\d+\]/g, '')

export default function Experience() {
  const { experience } = content

  return (
    <section
      id="experience"
      className="snap-section relative min-h-screen lg:h-screen w-full overflow-hidden flex flex-col justify-center pt-20 pb-6"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full">
        <div className="grid lg:grid-cols-[0.75fr_1.25fr] gap-6 lg:gap-10 lg:items-stretch">
          <div className="hidden lg:block h-[64vh] max-h-[640px]">
            <ParallaxFigure
              src="/images/david-on-laptop.png"
              alt="Marble David figure at a laptop, representing timeless craft meeting modern engineering"
              glow="#B0812F"
              speed={30}
              className="h-full"
              imgClassName="object-bottom"
            />
          </div>

          <div className="card-bg p-6 sm:p-8 lg:h-[64vh] lg:max-h-[640px] flex flex-col justify-center overflow-hidden">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="mb-1.5"
            >
              <span className="tracking-[0.3em] text-xs text-gold-dark font-semibold">
                Work &amp; Experience
              </span>
              <h2 className="rule-flourish font-display text-2xl sm:text-3xl md:text-4xl font-bold text-ink mt-1">
                Built by disciplined practice
              </h2>
            </motion.div>

            <ol className="relative space-y-2">
              <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-gold/60 via-ink/15 to-transparent" />
              {experience.map((job, i) => (
                <motion.li
                  key={job.role + job.company}
                  initial={{
                    opacity: 0,
                    x: i % 2 === 0 ? -110 : 110,
                    scale: 0.85,
                    filter: 'blur(8px)',
                  }}
                  whileInView={{ opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' }}
                  viewport={{ once: false, amount: 0.35 }}
                  transition={{ duration: 0.7, delay: i * 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="relative pl-7"
                >
                  <span className="absolute left-0 top-1 w-3.5 h-3.5 rounded-full bg-parchment border-2 border-gold" />

                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <h3 className="font-display text-base sm:text-lg font-bold text-ink leading-tight">
                      {job.role}
                    </h3>
                    <span className="text-gold-dark font-semibold text-sm">{job.company}</span>
                  </div>

                  <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-umber/75">
                    <span className="inline-flex items-center gap-1">
                      <Briefcase size={11} /> {clean(job.period)}
                    </span>
                    {job.location && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={11} /> {clean(job.location)}
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-sm text-umber leading-snug line-clamp-2 max-w-2xl">
                    {clean(job.description)}
                  </p>

                  {job.technologies && (
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {job.technologies.slice(0, 5).map((t) => (
                        <span
                          key={t}
                          className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-gold/10 text-gold-dark border border-gold/30"
                        >
                          {clean(t)}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
