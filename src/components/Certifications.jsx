import { motion } from 'framer-motion'
import { Award, Medal } from 'lucide-react'
import content from '../data/content.json'

const clean = (s = '') => s.replace(/\[cite:\s*\d+\]/g, '').trim()

// Hand-placed to land on the clear stretches of tablecloth in
// last-supper.png (1800x1005 source), avoiding the plates, hands and
// bread clustered toward the centre.
const PLACEMENTS = [
  { top: '76%', left: '5%', width: '27%', rotate: -2 },
  { top: '80%', left: '37%', width: '27%', rotate: 1.5 },
  { top: '75%', left: '69%', width: '27%', rotate: -1.5 },
]

export default function Certifications() {
  const { certificationsAndAwards } = content

  return (
    <section
      id="certifications"
      className="snap-section relative min-h-screen lg:h-screen w-full overflow-hidden flex flex-col justify-center pt-14 pb-10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-2 text-center"
        >
          <span className="tracking-[0.3em] text-xs text-gold-dark font-semibold">
            Certifications &amp; Recognition
          </span>
          <h2 className="rule-flourish center font-display text-2xl sm:text-3xl font-bold text-ink mt-1.5">
            Credentials, sealed
          </h2>
        </motion.div>

        {/* Bound by height (like every other section's figure) so the banner
            can never push the section past one screen — width follows from
            the fixed aspect ratio, so it still reads as a wide, dominant frame.
            The box matches the source aspect exactly (no letterboxing), so the
            card placements below map 1:1 to the image's own pixel coordinates. */}
        <div className="relative mx-auto h-[70vh] max-h-[625px] max-w-full aspect-[1800/1005]">
          <img
            src="/images/last-supper.png"
            alt="The Last Supper, credentials resting on the table before the gathering"
            className="absolute inset-0 w-full h-full object-contain"
            draggable={false}
          />

          {certificationsAndAwards.map((cert, i) => {
            const place = PLACEMENTS[i] ?? PLACEMENTS[PLACEMENTS.length - 1]
            return (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 24, rotate: 0 }}
                whileInView={{ opacity: 1, y: 0, rotate: place.rotate }}
                viewport={{ once: false, amount: 0.4 }}
                transition={{ duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4, rotate: 0, scale: 1.03 }}
                className="absolute cert-card rounded-lg px-3 py-2.5 sm:px-3.5 sm:py-3"
                style={{ top: place.top, left: place.left, width: place.width }}
              >
                <span className="absolute -top-2.5 -right-2.5 w-6 h-6 rounded-full bg-gold/30 border border-gold/70 flex items-center justify-center text-gold-dark shadow-sm">
                  {i === certificationsAndAwards.length - 1 ? (
                    <Medal size={11} />
                  ) : (
                    <Award size={11} />
                  )}
                </span>
                <p className="text-[9px] sm:text-[11px] tracking-widest text-umber font-semibold">
                  {cert.issuer}
                </p>
                <h3 className="font-display text-[12px] sm:text-base font-bold text-ink leading-snug mt-0.5 line-clamp-2">
                  {clean(cert.title)}
                </h3>
                {cert.period && (
                  <p className="mt-0.5 text-[9px] sm:text-[11px] text-gold-dark font-semibold">
                    {clean(cert.period)}
                  </p>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
