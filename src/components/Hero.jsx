import { motion } from 'framer-motion'
import { ArrowRight, Check, CalendarDays, Sparkles, Clock } from 'lucide-react'
import Bubbles from './Bubbles'
import Sparkle from './Sparkle'
import { ease } from './Reveal'
import { computeQuote, money } from '../lib/pricing'
import { scrollToId } from '../lib/scroll'

const sample = computeQuote({ bedrooms: 3, bathrooms: 2, type: 'deep', frequency: 'biweekly', extras: ['oven'] })

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease, delay },
})

function BookingCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: 0 }}
      animate={{ opacity: 1, y: 0, rotate: 2 }}
      transition={{ duration: 1, ease, delay: 0.35 }}
      className="relative mx-auto w-full max-w-sm"
    >
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative"
      >
        <div className="card relative overflow-hidden p-6 shadow-lift">
          <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-mint-200/70 blur-2xl" />
          <div className="relative flex items-center justify-between">
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-teal-600">Your quote</p>
              <p className="mt-1 whitespace-nowrap font-display text-lg font-bold">Deep clean · Bi-weekly</p>
            </div>
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-mint-100 text-teal">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </span>
          </div>

          <ul className="relative mt-5 space-y-2.5 text-sm">
            {[
              ['3 bedrooms · 2 bathrooms', null],
              ['Inside oven add-on', '+$25'],
              ['Bi-weekly savings', '−10%'],
            ].map(([label, val]) => (
              <li key={label} className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-charcoal-light">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-teal text-white">
                    <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {label}
                </span>
                {val && <span className="font-semibold text-teal-800">{val}</span>}
              </li>
            ))}
          </ul>

          <div className="relative mt-5 flex items-end justify-between rounded-2xl bg-cream p-4">
            <div>
              <p className="text-xs text-charcoal-light">Estimate per visit</p>
              <p className="font-display text-4xl font-extrabold tracking-tight text-teal-900">{money(sample.total)}</p>
            </div>
            <span className="rounded-full bg-mint px-3 py-1 text-xs font-bold text-teal-900">You save {money(sample.discount)}</span>
          </div>

          <div className="relative mt-4 flex items-center gap-2 rounded-full bg-teal px-4 py-3 text-sm font-semibold text-white">
            <CalendarDays className="h-4 w-4 text-mint" aria-hidden="true" />
            <span className="truncate">Thursday · Morning arrival</span>
            <ArrowRight className="ml-auto h-4 w-4" aria-hidden="true" />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.1, type: 'spring', stiffness: 260, damping: 16 }}
          className="absolute -left-6 -top-5 flex items-center gap-2 rounded-2xl bg-white px-3.5 py-2.5 text-xs font-semibold shadow-lift ring-1 ring-teal/5 sm:-left-12"
        >
          <span className="grid h-7 w-7 place-items-center rounded-full bg-sun/70">
            <Clock className="h-3.5 w-3.5 text-teal-900" aria-hidden="true" />
          </span>
          Priced in 30 sec
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.35, type: 'spring', stiffness: 260, damping: 16 }}
          className="absolute -bottom-6 -right-3 flex items-center gap-2 rounded-2xl bg-teal-900 px-3.5 py-2.5 text-xs font-semibold text-white shadow-lift sm:-right-8"
        >
          <Sparkle className="h-4 w-4 text-mint" />
          Supplies included
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pb-24 pt-10 sm:pt-16 lg:pb-32">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -left-32 top-10 h-[420px] w-[420px] animate-blob bg-mint-300/50 blur-3xl" />
        <div className="absolute -right-24 top-40 h-[380px] w-[380px] animate-blob bg-[#bfe9ff]/60 blur-3xl [animation-delay:-5s]" />
        <div className="absolute bottom-0 left-1/3 h-[300px] w-[300px] animate-blob bg-sun/30 blur-3xl [animation-delay:-9s]" />
        <div className="bg-dots absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      </div>
      <Bubbles />

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
        <div className="min-w-0 text-center lg:text-left">
          <motion.span {...fadeUp(0)} className="eyebrow">
            <Sparkle className="h-3 w-3" /> Comox Valley<span className="hidden sm:inline"> · House &amp; Commercial</span>
          </motion.span>
          <motion.h1
            {...fadeUp(0.08)}
            className="mt-6 text-balance text-[2.55rem] font-extrabold leading-[1.04] sm:text-6xl lg:text-[3.6rem] xl:text-[4.1rem]"
          >
            A Cleaner Home,{' '}
            <span className="relative inline-block text-teal">
              Priced in 30&nbsp;Seconds.
              <svg className="absolute -bottom-2 left-0 h-3 w-full text-mint" viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true">
                <motion.path
                  d="M2 9 C 60 2, 120 2, 160 6 S 260 11, 298 4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.1, delay: 0.7, ease }}
                />
              </svg>
            </span>
          </motion.h1>
          <motion.p {...fadeUp(0.16)} className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-charcoal-light lg:mx-0">
            Friendly, detail-loving cleaning for homes and businesses across the Comox Valley — with an instant online quote.
            No phone tag, no waiting for a call-back. Just your price, right now.
          </motion.p>
          <motion.div {...fadeUp(0.24)} className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
            <button type="button" onClick={() => scrollToId('calculator')} className="btn-primary group w-full !px-7 !py-4 text-base sm:w-auto">
              Get My Price
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => scrollToId('included')} className="btn-ghost w-full !py-4 sm:w-auto">
              See what&rsquo;s included
            </button>
          </motion.div>
          <motion.ul
            {...fadeUp(0.32)}
            className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-charcoal-light lg:justify-start"
          >
            {['Courtenay', 'Comox', 'Cumberland'].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-teal" strokeWidth={3} aria-hidden="true" /> Serving {t}
              </li>
            ))}
          </motion.ul>
        </div>

        <BookingCard />
      </div>

      <svg className="absolute bottom-0 left-0 w-full text-white" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path fill="currentColor" d="M0 48c160 28 320 32 480 16S800 8 960 16s320 48 480 40v24H0z" />
      </svg>
    </section>
  )
}
