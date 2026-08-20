import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import WrittenText from './WrittenText'
import { LOADER_HOLD_MS, LOADER_FADE_MS } from '../loaderTiming'

// Single straight shot, left to right, timed to land exactly as the hold
// phase ends — no looping, no arc, just release -> flight -> stop at the
// target's near edge (not into its centre, so the head never overlaps it).
function Arrow() {
  const durationS = LOADER_HOLD_MS / 1000
  return (
    <motion.div
      className="absolute z-10 pointer-events-none"
      style={{ top: '48%' }}
      initial={{ left: '17.7%', opacity: 0, scale: 0.85 }}
      animate={{
        left: '78.5%',
        opacity: [0, 1, 1, 1, 0.9],
        scale: [0.85, 1, 1, 1, 1.15],
      }}
      transition={{
        left: { duration: durationS, ease: 'easeOut' },
        opacity: { duration: durationS, times: [0, 0.06, 0.5, 0.94, 1] },
        scale: { duration: durationS, times: [0, 0.06, 0.5, 0.94, 1] },
      }}
    >
      <svg width="46" height="10" viewBox="0 0 46 10">
        <line x1="4" y1="5" x2="36" y2="5" stroke="#4A3626" strokeWidth="1.6" />
        <polygon points="36,1 45,5 36,9" fill="#B0812F" />
        <polygon points="4,5 0,2 0,8" fill="#8A6423" />
      </svg>
    </motion.div>
  )
}

// Sampled from card-bg.png's own tones (cream centre fading to a tanned,
// shadowed edge) rather than painting the texture image itself on screen.
const PARCHMENT_GRADIENT =
  'radial-gradient(ellipse at 50% 45%, #f7ecd8 0%, #efdbc0 35%, #d3b088 65%, #b0854f 88%, #8a6423 100%)'

// A coarser, warm-tinted turbulence pattern than the site-wide .grain-overlay
// (lower baseFrequency = bigger "grains", feColorMatrix tints it sandy
// rather than grey) — kept invisible until the fade starts, then swelled in
// and back out, so the page reads as dissolving into sand rather than just
// fading.
const SAND_TEXTURE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='260'%3E%3Cfilter id='s'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='3' stitchTiles='stitch' seed='7'/%3E%3CfeColorMatrix type='matrix' values='0 0 0 0 0.55  0 0 0 0 0.38  0 0 0 0 0.16  0 0 0 1 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23s)'/%3E%3C/svg%3E\")"

const FADE_EASE = [0.4, 0, 0.2, 1]

export default function Loader({ onDone }) {
  const [visible, setVisible] = useState(true)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const holdTimer = setTimeout(() => {
      setFading(true)
      // Hero's entrance is armed now, at the start of the fade, so it's
      // already animating in behind the loader as it dissolves — not
      // waiting for the fade to finish first.
      onDone?.()
    }, LOADER_HOLD_MS)
    return () => clearTimeout(holdTimer)
  }, [onDone])

  useEffect(() => {
    if (!fading) return
    const fadeTimer = setTimeout(() => {
      document.body.style.overflow = ''
      setVisible(false)
    }, LOADER_FADE_MS)
    return () => clearTimeout(fadeTimer)
  }, [fading])

  if (!visible) return null

  const fadeDurationS = LOADER_FADE_MS / 1000

  return (
    <motion.div
      id="site-loader"
      className="fixed inset-0 z-[100] overflow-hidden"
      style={{ background: PARCHMENT_GRADIENT }}
      animate={
        fading
          ? { opacity: 0, scale: 1.04, filter: 'blur(5px)' }
          : { opacity: 1, scale: 1, filter: 'blur(0px)' }
      }
      transition={{ duration: fadeDurationS, ease: FADE_EASE }}
      aria-hidden="true"
    >
      <div className="grain-overlay opacity-40" />

      {/* the sand burst — silent until the fade starts, swells in, then
          dissipates along with the rest of the page */}
      <motion.div
        className="absolute inset-0 pointer-events-none mix-blend-multiply"
        style={{ backgroundImage: SAND_TEXTURE, backgroundSize: '260px 260px' }}
        animate={{ opacity: fading ? [0, 0.85, 0.7, 0] : 0 }}
        transition={{ duration: fadeDurationS, times: [0, 0.4, 0.75, 1] }}
      />

      <div className="relative w-full h-full max-w-6xl mx-auto">
        <img
          src="/images/loader-page-img-trim.png"
          alt=""
          className="absolute left-[10%] top-[44.4%] h-[15vh] w-auto object-contain drop-shadow-relic"
          draggable={false}
        />
        <img
          src="/images/target-trim.png"
          alt=""
          className="absolute right-[10%] top-[42.6%] h-[13vh] w-auto object-contain drop-shadow-relic"
          draggable={false}
        />
        <Arrow />

        <WrittenText
          as="p"
          text="Pulkit Vashistha"
          charDelay={0.045}
          className="absolute bottom-[8%] left-1/2 -translate-x-1/2 font-signature font-bold text-5xl sm:text-6xl text-umber"
        />
      </div>
    </motion.div>
  )
}
