import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import content from '../data/content.json'
import WrittenText from './WrittenText'

// Three explicit stages, gated by `ready` (flipped true once by App the
// instant the loader hands off):
//   1. portrait (+ the nav signature, timed separately in Nav.jsx)
//   2. the banner/CTA *backgrounds* only, fully in
//   3. once stage 2 has finished, the text written on top of them
// Each stage's delay starts only after the previous one's slowest element
// has actually finished animating, rather than an even stagger — that's
// the "fully loaded, then text" ordering that was asked for.
//
// Every element below uses named variants (hidden/show) rather than a
// single shared `transition`, specifically so the *hidden* side can carry
// its own short, delay-free transition. Otherwise the long stage delay
// governs the exit direction too: scroll away and back within a couple of
// seconds — completely normal — and nothing has actually had time to
// revert before whileInView re-fires "show", so it just sits there
// already visible with no replay, out of sync with whichever sibling did
// have time to reset.
const STAGE_2 = 1.05
const STAGE_3 = 2.05
const SCROLL_CUE = 3.1
const EXIT = { duration: 0.3 }

const HERO_BG_RATIO = '1179 / 454'
const CTA_BG_RATIO = '1145 / 439'

export default function Hero({ ready }) {
  const { personalInfo } = content

  return (
    <section
      id="home"
      className="snap-section relative min-h-screen lg:h-screen w-full overflow-hidden flex flex-col justify-center pt-20 pb-6"
    >
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center gap-8 lg:gap-6">
          {/* Left: banner background first (stage 2), heading text only
              once it's fully unfurled (stage 3). */}
          <div className="order-2 lg:order-1 flex items-center justify-center lg:justify-end w-full">
            <div className="relative w-full max-w-[20rem] sm:max-w-sm" style={{ aspectRatio: HERO_BG_RATIO }}>
              <motion.img
                src="/images/hero-bg-trim.png"
                alt=""
                className="absolute inset-0 w-full h-full object-contain drop-shadow-relic"
                style={{ transformOrigin: 'center' }}
                variants={{
                  hidden: { scaleX: 0, opacity: 0, transition: EXIT },
                  show: { scaleX: 1, opacity: 1, transition: { delay: STAGE_2, duration: 0.9, ease: [0.65, 0, 0.35, 1] } },
                }}
                initial="hidden"
                whileInView={ready ? 'show' : 'hidden'}
                viewport={{ once: false, amount: 0.5 }}
                draggable={false}
              />
              <div className="absolute inset-0 flex items-center justify-center text-center px-11 sm:px-12">
                <WrittenText
                  as="p"
                  text="AEM Developer & Solutions Architect"
                  active={ready}
                  delay={STAGE_3}
                  charDelay={0.018}
                  className="font-display font-bold tracking-wide text-ink text-sm sm:text-base leading-snug"
                />
              </div>
            </div>
          </div>

          {/* Centre: portrait — stage 1, alongside the nav signature */}
          <motion.div
            variants={{
              hidden: { opacity: 0, scale: 0.85, y: 30, transition: EXIT },
              show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
            }}
            initial="hidden"
            whileInView={ready ? 'show' : 'hidden'}
            viewport={{ once: false, amount: 0.5 }}
            className="order-1 lg:order-2 relative h-[375px] sm:h-[500px] lg:h-[75vh] flex items-end justify-center"
          >
            <div
              className="absolute bottom-6 w-3/4 h-10 rounded-full blur-2xl opacity-50"
              style={{ background: 'radial-gradient(closest-side, #23191340, transparent 80%)' }}
            />
            <img
              src="/images/profile.png"
              alt={`${personalInfo.name}, portrait in Renaissance dress`}
              className="relative h-full w-auto object-contain drop-shadow-relic"
              draggable={false}
            />
          </motion.div>

          {/* Right: both CTA backgrounds first (stage 2), their labels only
              once the plaques are fully in (stage 3) — same write-on
              treatment as the heading above. */}
          <div className="order-3 flex flex-col items-center lg:items-start justify-center gap-4 w-full">
            <motion.button
              variants={{
                hidden: { opacity: 0, scale: 0.8, y: 14, transition: EXIT },
                show: { opacity: 1, scale: 1, y: 0, transition: { delay: STAGE_2, duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
              }}
              initial="hidden"
              whileInView={ready ? 'show' : 'hidden'}
              viewport={{ once: false, amount: 0.5 }}
              onClick={() =>
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="group relative w-full max-w-[14rem]"
              style={{ aspectRatio: CTA_BG_RATIO }}
            >
              <img
                src="/images/cta-bg-trim.png"
                alt=""
                className="absolute inset-0 w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                draggable={false}
              />
              <span className="absolute inset-0 flex items-center justify-center gap-1.5 px-9">
                <WrittenText
                  as="span"
                  text="Work With Me"
                  active={ready}
                  delay={STAGE_3}
                  charDelay={0.03}
                  className="font-display font-bold tracking-wide text-ink text-xs sm:text-sm"
                />
                <ArrowUpRight
                  size={14}
                  className="text-ink transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </motion.button>

            <motion.button
              variants={{
                hidden: { opacity: 0, scale: 0.8, y: 14, transition: EXIT },
                show: { opacity: 1, scale: 1, y: 0, transition: { delay: STAGE_2 + 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
              }}
              initial="hidden"
              whileInView={ready ? 'show' : 'hidden'}
              viewport={{ once: false, amount: 0.5 }}
              onClick={() =>
                document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="group relative w-full max-w-[14rem]"
              style={{ aspectRatio: CTA_BG_RATIO }}
            >
              <img
                src="/images/cta-bg-trim.png"
                alt=""
                className="absolute inset-0 w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                draggable={false}
              />
              <span className="absolute inset-0 flex items-center justify-center px-9">
                <WrittenText
                  as="span"
                  text="View Projects"
                  active={ready}
                  delay={STAGE_3 + 0.15}
                  charDelay={0.03}
                  className="font-display font-bold tracking-wide text-ink text-xs sm:text-sm"
                />
              </span>
            </motion.button>
          </div>
        </div>
      </div>

      <motion.button
        variants={{
          hidden: { opacity: 0, transition: EXIT },
          show: { opacity: 1, transition: { delay: SCROLL_CUE, duration: 0.8 } },
        }}
        initial="hidden"
        whileInView={ready ? 'show' : 'hidden'}
        viewport={{ once: false, amount: 0.5 }}
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-ink/50 hover:text-gold-dark transition-colors"
        aria-label="Scroll to About"
      >
        <span className="text-[10px] tracking-[0.3em]">Scroll</span>
        <ArrowDown size={18} className="animate-bounce" />
      </motion.button>
    </section>
  )
}
