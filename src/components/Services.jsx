import { motion } from 'framer-motion'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { SERVICES } from '../lib/data'
import { SectionHeading, ease } from './Reveal'

const container = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } }
const item = { hidden: { opacity: 0, y: 32, scale: 0.97 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease } } }

export default function Services({ onPick }) {
  return (
    <section id="services" className="scroll-mt-24 bg-white pb-20 pt-10 sm:pb-28 sm:pt-14">
      <div className="container-x">
        <SectionHeading
          icon={Sparkles}
          eyebrow="Services"
          title="Every kind of clean, one friendly team."
          lead="From weekly tidy-ups to keys-in-hand move-outs, pick the clean that fits your space — then price it instantly."
        />

        <motion.ul
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6"
        >
          {SERVICES.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.li key={s.id} variants={item} className={i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}>
                <motion.button
                  type="button"
                  onClick={() => onPick(s)}
                  whileHover={{ y: -8 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="group relative flex h-full w-full flex-col overflow-hidden rounded-3xl bg-cream p-7 text-left ring-1 ring-teal/5 transition-shadow duration-300 hover:shadow-lift"
                >
                  <span
                    className={`absolute -right-14 -top-14 h-44 w-44 rounded-full bg-gradient-to-br ${s.tint} opacity-80 transition-transform duration-700 group-hover:scale-[1.6]`}
                    aria-hidden="true"
                  />
                  <span className="relative flex items-start justify-between">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-teal shadow-soft transition duration-500 group-hover:-rotate-6 group-hover:scale-110">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </span>
                    {s.tag && (
                      <span className="rounded-full bg-teal px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-mint">{s.tag}</span>
                    )}
                  </span>
                  <span className="relative mt-6 block font-display text-xl font-bold">{s.title}</span>
                  <span className="relative mt-2 block flex-1 text-[15px] leading-relaxed text-charcoal-light">{s.text}</span>
                  <span className="relative mt-6 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-teal">
                    {s.calcType ? 'Price this clean' : 'Request a walkthrough'}
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </motion.button>
              </motion.li>
            )
          })}
        </motion.ul>
      </div>
    </section>
  )
}
