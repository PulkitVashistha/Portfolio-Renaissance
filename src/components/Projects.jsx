import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import content from '../data/content.json'

const clean = (s = '') => s.replace(/\[cite:\s*\d+\]/g, '')

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}

export default function Projects() {
  const { projects } = content

  return (
    <section
      id="portfolio"
      className="snap-section relative min-h-screen lg:h-screen w-full overflow-hidden flex flex-col justify-center pt-20 pb-6"
    >
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-4 card-bg px-7 py-6 inline-block"
        >
          <span className="tracking-[0.3em] text-xs text-gold-dark font-semibold">
            Portfolio
          </span>
          <h2 className="rule-flourish font-display text-2xl sm:text-3xl md:text-4xl font-bold text-ink mt-2">
            Selected client work
          </h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.1 }}
          className="grid md:grid-cols-2 gap-4"
        >
          {projects.map((p, i) => (
            <motion.article
              key={p.name}
              variants={{
                hidden: { opacity: 0, scale: 0.94, rotate: i % 2 === 0 ? -1 : 1 },
                show: {
                  opacity: 1,
                  scale: 1,
                  rotate: 0,
                  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              whileHover={{ y: -5 }}
              className="group relative card-bg-2 p-7 md:p-9"
            >
              <div className="relative flex items-start justify-between gap-3">
                <h3 className="font-display text-lg md:text-xl font-bold text-ink leading-tight">
                  {p.name}
                </h3>
                <span className="flex-none mt-0.5 w-7 h-7 rounded-full border border-gold/40 flex items-center justify-center text-gold-dark group-hover:bg-gold group-hover:text-ink transition-colors duration-300">
                  <ArrowUpRight size={13} />
                </span>
              </div>
              <p className="mt-0.5 text-[10px] tracking-widest text-umber font-semibold">
                {clean(p.period)}
              </p>

              <p className="relative mt-2 text-xs md:text-sm text-umber leading-snug line-clamp-3">
                {clean(p.description)}
              </p>

              {p.technologies && (
                <div className="relative mt-2.5 flex flex-wrap gap-1.5">
                  {p.technologies.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-ink/[0.04] text-ink/70 border border-ink/10"
                    >
                      {clean(t)}
                    </span>
                  ))}
                </div>
              )}
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
