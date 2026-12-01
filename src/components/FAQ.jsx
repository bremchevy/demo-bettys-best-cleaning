import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus, MessageCircleQuestion } from 'lucide-react'
import { FAQS } from '../lib/data'
import { SectionHeading, ease } from './Reveal'

export default function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.4fr]">
        <div>
          <SectionHeading
            icon={MessageCircleQuestion}
            eyebrow="FAQ"
            title="Good questions, honest answers."
            lead="Everything you might want to know before booking. Still curious? Add a note to your booking request."
          />
        </div>
        <ul className="space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i
            return (
              <motion.li
                key={f.q}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, ease, delay: i * 0.06 }}
                className={`overflow-hidden rounded-3xl ring-1 transition-colors duration-300 ${
                  isOpen ? 'bg-white shadow-soft ring-teal/15' : 'bg-white/60 ring-teal/10 hover:bg-white'
                }`}
              >
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-base font-semibold sm:text-lg"
                  >
                    {f.q}
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors ${
                        isOpen ? 'bg-teal text-mint' : 'bg-mint-100 text-teal'
                      }`}
                    >
                      <Plus className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-a-${i}`}
                      role="region"
                      aria-labelledby={`faq-q-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease }}
                    >
                      <p className="px-6 pb-6 text-[15px] leading-relaxed text-charcoal-light">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
