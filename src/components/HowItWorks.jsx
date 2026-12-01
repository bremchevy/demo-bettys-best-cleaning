import { motion } from 'framer-motion'
import { Calculator, CalendarCheck, Sparkles, Route } from 'lucide-react'
import { STEPS } from '../lib/data'
import { SectionHeading, ease } from './Reveal'

const ICONS = [Calculator, CalendarCheck, Sparkles]

export default function HowItWorks() {
  return (
    <section id="how" className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28">
      <div className="bg-dots absolute inset-0 -z-10 opacity-60 [mask-image:linear-gradient(to_bottom,transparent,black,transparent)]" aria-hidden="true" />
      <div className="container-x">
        <SectionHeading center icon={Route} eyebrow="How it works" title="Three steps to a sparkling space." />

        <ol className="relative mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
          <svg
            className="pointer-events-none absolute left-[16.66%] right-[16.66%] top-10 hidden h-4 w-[66.66%] md:block"
            viewBox="0 0 600 16"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <motion.path
              d="M0 8 Q 150 -4 300 8 T 600 8"
              fill="none"
              stroke="#0b6e5f"
              strokeOpacity="0.35"
              strokeWidth="2.5"
              strokeDasharray="2 10"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease }}
            />
          </svg>
          <span
            className="absolute bottom-10 left-10 top-10 w-0 border-l-[3px] border-dotted border-teal/30 md:hidden"
            aria-hidden="true"
          />

          {STEPS.map((s, i) => {
            const Icon = ICONS[i]
            return (
              <motion.li
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, ease, delay: 0.15 + i * 0.18 }}
                className="group relative flex gap-5 md:flex-col md:items-center md:text-center"
              >
                <span className="relative z-10 grid h-20 w-20 shrink-0 place-items-center rounded-[1.75rem] bg-white text-teal shadow-lift ring-1 ring-teal/5 transition duration-500 group-hover:-translate-y-1 group-hover:rotate-6 group-hover:bg-teal group-hover:text-mint">
                  <Icon className="h-8 w-8" aria-hidden="true" />
                  <span className="absolute -right-2 -top-2 grid h-8 w-8 place-items-center rounded-full bg-mint font-display text-sm font-extrabold text-teal-900 ring-4 ring-cream">
                    {i + 1}
                  </span>
                </span>
                <div className="pt-2 md:pt-6">
                  <h3 className="text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-charcoal-light md:mx-auto">{s.text}</p>
                </div>
              </motion.li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
