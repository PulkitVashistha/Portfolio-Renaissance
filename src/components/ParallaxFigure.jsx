import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

/**
 * A cut-out figure that floats above the fresco background: a blurred
 * radial "shadow" gives it depth, a layered drop-shadow lifts it off the
 * wall, and scroll-linked parallax makes it drift at a different speed
 * than the page — the illusion of a statue standing proud of a mural.
 */
export default function ParallaxFigure({
  src,
  alt,
  glow = '#B0812F',
  speed = 60,
  className = '',
  imgClassName = '',
  flip = false,
}) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed])
  const rotate = useTransform(scrollYProgress, [0, 1], [flip ? 2 : -2, flip ? -2 : 2])

  return (
    <div ref={ref} className={`relative ${className}`}>
      <div
        className="absolute inset-0 blur-[70px] opacity-40 scale-90"
        style={{
          background: `radial-gradient(closest-side, ${glow}, transparent 75%)`,
        }}
        aria-hidden="true"
      />
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ y, rotate }}
        className={`relative w-full h-full object-contain drop-shadow-relic ${
          flip ? 'scale-x-[-1]' : ''
        } ${imgClassName}`}
        draggable={false}
      />
    </div>
  )
}
