import { motion } from 'framer-motion'
import content from '../data/content.json'
import ParallaxFigure from './ParallaxFigure'

const clean = (s = '') => s.replace(/\[cite:\s*\d+\]/g, '').trim()

const ICONS = {
  'AEM(6.2-6.5)': '/images/AEM.jpeg',
  AEMaaCS: '/images/AEM.jpeg',
  AEP: '/images/adobe-experience-platform.png',
  'Adobe Analytics': '/images/adobe-analytics.png',
  AJO: '/images/adobe-journey-optimizer.png',
  'Adobe Campaign Standard': '/images/adobe-campaign.png',
  'Adobe Launch': '/images/adobe-launch.png',
  Java: '/images/java.png',
  JavaScript: '/images/javascript.png',
  GraphQL: '/images/graphql.png',
  React: '/images/react.png',
  'AEM Forms': '/images/AEM.jpeg',
  docker: '/images/docker.png',
  GIT: '/images/git.png',
  'DeepL Translation': '/images/deepl.jpeg',
}

const GROUPS = [
  { title: 'Adobe Suite', key: 'adobeSuite' },
  { title: 'AEP', key: 'adobeExperiencePlatform' },
  { title: 'Languages', key: 'languages' },
  { title: 'Frameworks', key: 'frameworks' },
  { title: 'Infrastructure', key: 'infrastructure' }
]

// Plain (non-motion) badge — with ~20 of these on screen at once, animating
// each individually with its own spring was what made this section hang on
// scroll-in. The group they sit in still animates; a whileHover here is
// cheap since only one badge is ever animating at a time.
function Badge({ name }) {
  const label = clean(name)
  const icon = ICONS[label]

  return (
    <div className="flex items-center gap-2 rounded-full glass-chip border border-ink/10 hover:border-gold/50 hover:-translate-y-0.5 hover:scale-[1.06] transition-[transform,border-color] duration-200 pl-2 pr-3 py-1.5">
      <span className="w-[22px] h-[22px] rounded-full bg-white flex items-center justify-center overflow-hidden flex-none border border-ink/5">
        {icon ? (
          <img src={icon} alt="" className="w-full h-full object-contain" draggable={false} />
        ) : (
          <span className="text-[8px] font-bold text-gold-dark">
            {label.slice(0, 2).toUpperCase()}
          </span>
        )}
      </span>
      <span className="text-xs font-medium text-ink/80 whitespace-nowrap">{label}</span>
    </div>
  )
}

export default function Tools() {
  const { skills } = content

  return (
    <section
      id="tools"
      className="snap-section relative min-h-screen w-full overflow-hidden flex flex-col justify-center pt-24 pb-8"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full grid lg:grid-cols-[0.55fr_1.45fr] gap-5 lg:gap-8 lg:items-stretch">
        <div className="hidden lg:block h-[75vh] max-h-[750px]">
          <ParallaxFigure
            src="/images/renaissance-art-2.png"
            alt="Classical figure in flowing robes, gesturing toward the tools of the craft, head to toe"
            glow="#8A6423"
            speed={26}
            flip
            imgClassName="object-bottom"
            className="h-full"
          />
        </div>

        <div className="card-bg p-7 sm:p-9 lg:h-[75vh] lg:max-h-[750px] flex flex-col justify-center gap-3">
          <div>
            <span className="tracking-[0.3em] text-xs text-gold-dark font-semibold">
              Tools &amp; Technologies
            </span>
            <h2 className="rule-flourish font-display text-2xl md:text-3xl font-bold text-ink mt-1">
              An artisan&rsquo;s toolkit
            </h2>
          </div>

          <div className="flex flex-col gap-y-3">
            {GROUPS.map((group, gi) => {
              const items = skills[group.key]
              if (!items?.length) return null
              return (
                <motion.div
                  key={group.key}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: gi * 0.06 }}
                >
                  <h3 className="text-[10px] tracking-[0.25em] text-umber font-bold mb-1.5">
                    {group.title}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {items.map((item) => (
                      <Badge key={item} name={item} />
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
