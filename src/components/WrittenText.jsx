import { motion } from 'framer-motion'

const container = (charDelay, delay) => ({
  // The hidden transition is deliberately fast and delay-free even though
  // `delay` here can be several seconds — without that, leaving the
  // viewport reverts on the *same* long delay as the staged entrance, so a
  // normal quick scroll-away-and-back never has time to actually reset
  // before whileInView fires "show" again, and the text is just left
  // stuck visible while its sibling images correctly replay.
  hidden: { transition: { staggerChildren: 0.01, delayChildren: 0, duration: 0.25 } },
  show: { transition: { staggerChildren: charDelay, delayChildren: delay } },
})

const char = {
  hidden: { opacity: 0, y: 6, filter: 'blur(3px)', transition: { duration: 0.2 } },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
}

const SPACE = String.fromCharCode(32)

/**
 * Reveals `text` one character at a time — ink settling in rather than a
 * hard cut to visible — instead of animating the whole string as one block.
 *
 * Always tracks its own scroll visibility (whileInView, viewport.once:false)
 * so it resets and replays on every re-entry, same as its sibling elements.
 * `active` is an *additional* gate on top of that (used for the initial
 * loader handoff, where the text is already in view but must wait for
 * `ready`) — while inactive it stays hidden even if in view; once active,
 * it behaves like any other whileInView element.
 */
export default function WrittenText({
  text,
  as: Tag = 'span',
  className = '',
  charClassName = '',
  charDelay = 0.035,
  delay = 0,
  active = true,
  viewportAmount = 0.6,
  ...rest
}) {
  // Words are kept in their own whitespace-nowrap group, with the space
  // between words rendered as a plain sibling rather than every character
  // (space included) becoming its own inline-block — that's what let lines
  // break mid-word, since inline-block erases the normal word-boundary
  // wrap points a browser relies on.
  const words = text.split(SPACE)

  return (
    <Tag className={className} {...rest}>
      <motion.span
        className="inline-block"
        variants={container(charDelay, delay)}
        initial="hidden"
        whileInView={active ? 'show' : 'hidden'}
        viewport={{ once: false, amount: viewportAmount }}
      >
        {words.map((word, wi) => (
          <span key={wi}>
            <span className="inline-block whitespace-nowrap">
              {Array.from(word).map((ch, ci) => (
                <motion.span key={ci} className={`inline-block ${charClassName}`} variants={char}>
                  {ch}
                </motion.span>
              ))}
            </span>
            {wi < words.length - 1 ? SPACE : ''}
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}
