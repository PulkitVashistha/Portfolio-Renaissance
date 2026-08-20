import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, Linkedin, ExternalLink, Send, MapPin } from 'lucide-react'
import content from '../data/content.json'

const clean = (s = '') => s.replace(/\[cite:\s*\d+\]/g, '').trim()

const fieldVariants = {
  hidden: { opacity: 0, y: 18 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Contact() {
  const { personalInfo } = content
  const [form, setForm] = useState({ name: '', email: '', project: '', message: '' })
  const [sent, setSent] = useState(false)

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`New project inquiry from ${form.name || 'your website'}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nProject type: ${form.project}\n\n${form.message}`,
    )
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section
      id="contact"
      className="snap-section relative min-h-screen lg:h-screen w-full overflow-hidden flex flex-col justify-center pt-20 pb-6"
    >
      <div className="relative max-w-6xl mx-auto px-6 lg:px-10 w-full grid lg:grid-cols-[0.9fr_1.1fr] gap-5 xl:gap-10 lg:items-stretch">
        <div className="flex flex-col gap-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="card-bg p-7 sm:p-9"
          >
            <span className="tracking-[0.3em] text-xs text-gold-dark font-semibold">
              Contact
            </span>
            <h2 className="rule-flourish font-display text-3xl sm:text-4xl font-bold text-ink mt-2">
              Let&rsquo;s commission the work
            </h2>
            <p className="mt-4 text-sm md:text-base text-umber leading-snug max-w-md">
              Have an AEM build, migration, or AEP initiative in mind? I typically reply within
              one business day.
            </p>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="card-bg p-7 sm:p-9 space-y-3"
          >
            <li>
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2.5 text-sm text-ink hover:text-gold-dark transition-colors"
              >
                <span className="w-8 h-8 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center flex-none">
                  <Mail size={14} />
                </span>
                {personalInfo.email}
              </a>
            </li>
            <li>
              <span className="flex items-center gap-2.5 text-sm text-ink">
                <span className="w-8 h-8 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center flex-none">
                  <Phone size={14} />
                </span>
                {clean(personalInfo.phone)}
              </span>
            </li>
            <li>
              <span className="flex items-center gap-2.5 text-sm text-ink">
                <span className="w-8 h-8 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center flex-none">
                  <MapPin size={14} />
                </span>
                {personalInfo.location}
              </span>
            </li>
            <li>
              <a
                href={personalInfo.profiles.linkedIn}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 text-sm text-ink hover:text-gold-dark transition-colors"
              >
                <span className="w-8 h-8 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center flex-none">
                  <Linkedin size={14} />
                </span>
                LinkedIn Profile
                <ExternalLink size={13} className="opacity-50" />
              </a>
            </li>
          </motion.ul>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="card-bg p-7 md:p-9 h-fit"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <motion.div custom={0} variants={fieldVariants}>
              <label className="text-xs tracking-wide text-umber/70 font-semibold">
                Name
              </label>
              <input
                required
                value={form.name}
                onChange={update('name')}
                type="text"
                placeholder="Your name"
                className="mt-1.5 w-full rounded-lg border border-ink/15 bg-parchment px-3.5 py-2 text-sm text-ink placeholder:text-umber/40 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition"
              />
            </motion.div>
            <motion.div custom={1} variants={fieldVariants}>
              <label className="text-xs tracking-wide text-umber/70 font-semibold">
                Email
              </label>
              <input
                required
                value={form.email}
                onChange={update('email')}
                type="email"
                placeholder="you@company.com"
                className="mt-1.5 w-full rounded-lg border border-ink/15 bg-parchment px-3.5 py-2 text-sm text-ink placeholder:text-umber/40 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition"
              />
            </motion.div>
          </div>

          <motion.div custom={2} variants={fieldVariants} className="mt-3">
            <label className="text-xs tracking-wide text-umber/70 font-semibold">
              Project Type
            </label>
            <input
              value={form.project}
              onChange={update('project')}
              type="text"
              placeholder="e.g. AEMaaCS migration, AJO campaign build..."
              className="mt-1.5 w-full rounded-lg border border-ink/15 bg-parchment px-3.5 py-2 text-sm text-ink placeholder:text-umber/40 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition"
            />
          </motion.div>

          <motion.div custom={3} variants={fieldVariants} className="mt-3">
            <label className="text-xs tracking-wide text-umber/70 font-semibold">
              Message
            </label>
            <textarea
              required
              value={form.message}
              onChange={update('message')}
              rows={3}
              placeholder="Tell me a little about your project and timeline..."
              className="mt-1.5 w-full rounded-lg border border-ink/15 bg-parchment px-3.5 py-2 text-sm text-ink placeholder:text-umber/40 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition resize-none"
            />
          </motion.div>

          <motion.button
            custom={4}
            variants={fieldVariants}
            type="submit"
            className="mt-4 w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-ink text-parchment-light px-7 py-2.5 text-sm font-semibold tracking-wide hover:bg-gold hover:text-ink transition-colors duration-300"
          >
            Send Inquiry
            <Send size={14} />
          </motion.button>

          {sent && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 text-xs text-gold-dark"
            >
              Your email client should now be open with your message ready to send.
            </motion.p>
          )}
        </motion.form>
      </div>
    </section>
  )
}
