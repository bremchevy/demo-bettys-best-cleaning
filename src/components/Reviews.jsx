import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote, Heart } from 'lucide-react'
import { REVIEWS } from '../lib/data'
import Reveal, { SectionHeading } from './Reveal'
import Sparkle from './Sparkle'

const INTERVAL = 5500

export default function Reviews() {
  const [[index, dir], setState] = useState([0, 1])
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()

  const go = useCallback((delta) => {
    setState(([i]) => [(i + delta + REVIEWS.length) % REVIEWS.length, delta])
  }, [])

  useEffect(() => {
    if (paused) return
    const t = setTimeout(() => go(1), INTERVAL)
    return () => clearTimeout(t)
  }, [index, paused, go])

  const r = REVIEWS[index]
  const offset = reduce ? 0 : 60

  return (
    <section id="reviews" className="scroll-mt-24 bg-white py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading center icon={Heart} eyebrow="Reviews" title="Kind words (sample quotes)" lead="Illustrative examples for this concept preview — not real customer reviews." />

        <Reveal className="mx-auto mt-14 max-w-3xl">
          <div
            className="relative"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            role="region"
            aria-roledescription="carousel"
            aria-label="Sample customer quotes"
          >
            <div className="relative min-h-[340px] overflow-hidden rounded-3xl bg-gradient-to-br from-mint-100 via-cream to-white p-8 ring-1 ring-teal/10 sm:min-h-[300px] sm:p-12">
              <Quote className="absolute -left-2 -top-2 h-28 w-28 rotate-180 text-mint/60" aria-hidden="true" />
              <Sparkle className="absolute right-8 top-8 h-5 w-5 animate-twinkle text-mint-500" />
              <AnimatePresence mode="wait" custom={dir} initial={false}>
                <motion.figure
                  key={index}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * offset }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -dir * offset }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                  aria-live={paused ? 'polite' : 'off'}
                >
                  <blockquote className="font-display text-xl font-medium leading-relaxed text-charcoal sm:text-2xl">&ldquo;{r.quote}&rdquo;</blockquote>
                  <figcaption className="mt-8 flex items-center gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-teal font-display text-lg font-bold text-mint">{r.name[0]}</span>
                    <span>
                      <span className="block font-display font-semibold">{r.name}</span>
                      <span className="text-sm text-charcoal-light">{r.town}</span>
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>

              {!paused && !reduce && (
                <motion.span
                  key={`bar-${index}`}
                  className="absolute bottom-0 left-0 h-1 bg-teal/60"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: INTERVAL / 1000, ease: 'linear' }}
                  aria-hidden="true"
                />
              )}
            </div>

            <div className="mt-6 flex items-center justify-between">
              <div className="flex gap-2">
                {REVIEWS.map((rv, i) => (
                  <button
                    key={rv.name}
                    type="button"
                    onClick={() => setState([i, i > index ? 1 : -1])}
                    aria-label={`Show quote ${i + 1} of ${REVIEWS.length}`}
                    aria-current={i === index}
                    className={`h-2.5 rounded-full transition-all duration-500 ${i === index ? 'w-8 bg-teal' : 'w-2.5 bg-teal/20 hover:bg-teal/40'}`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous quote"
                  className="grid h-11 w-11 place-items-center rounded-full bg-cream text-teal ring-1 ring-teal/15 transition hover:bg-mint-100"
                >
                  <ChevronLeft className="h-5 w-5" />
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next quote"
                  className="grid h-11 w-11 place-items-center rounded-full bg-teal text-white shadow-soft transition hover:bg-teal-800"
                >
                  <ChevronRight className="h-5 w-5" />
                </motion.button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
