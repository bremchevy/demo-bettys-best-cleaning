import { useMemo } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Minus,
  Plus,
  Check,
  Calculator as CalcIcon,
  BedDouble,
  Bath,
  Home,
  Sparkles,
  Truck,
  CookingPot,
  Refrigerator,
  AppWindow,
  Shirt,
  ArrowRight,
  Info,
  RotateCcw,
} from 'lucide-react'
import { CLEAN_TYPES, FREQUENCIES, EXTRAS, DEFAULT_CALC, computeQuote, money } from '../lib/pricing'
import AnimatedNumber from './AnimatedNumber'
import Reveal, { SectionHeading, ease } from './Reveal'
import Sparkle from './Sparkle'

const TYPE_ICONS = { regular: Home, deep: Sparkles, move: Truck }
const EXTRA_ICONS = { oven: CookingPot, fridge: Refrigerator, windows: AppWindow, laundry: Shirt }

function Step({ n, title, hint, children }) {
  return (
    <fieldset className="relative">
      <legend className="flex w-full items-center gap-3">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-teal font-display text-sm font-bold text-mint">{n}</span>
        <span className="font-display text-lg font-bold">{title}</span>
        {hint && <span className="ml-auto hidden text-xs text-charcoal-light sm:inline">{hint}</span>}
      </legend>
      <div className="mt-4">{children}</div>
    </fieldset>
  )
}

function Stepper({ label, note, icon: Icon, value, min, max, onChange }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-3xl bg-cream p-3 pl-4 ring-1 ring-teal/10">
      <span className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white text-teal shadow-soft">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <span>
          <span className="block font-display text-[15px] font-semibold" id={`${label}-label`}>
            {label}
          </span>
          <span className="block text-xs text-charcoal-light">{note}</span>
        </span>
      </span>
      <span className="flex items-center gap-1.5" role="group" aria-labelledby={`${label}-label`}>
        <motion.button
          type="button"
          whileTap={{ scale: 0.85 }}
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label={`Fewer ${label.toLowerCase()}`}
          className="grid h-10 w-10 place-items-center rounded-full bg-white text-teal ring-1 ring-teal/15 transition hover:bg-mint-100 disabled:cursor-not-allowed disabled:opacity-35"
        >
          <Minus className="h-4 w-4" strokeWidth={2.5} />
        </motion.button>
        <span className="relative grid h-10 w-10 place-items-center overflow-hidden font-display text-xl font-bold tabular-nums" aria-live="polite">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={value}
              initial={{ y: 18, opacity: 0, scale: 0.6 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -18, opacity: 0, scale: 0.6 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            >
              {value}
            </motion.span>
          </AnimatePresence>
        </span>
        <motion.button
          type="button"
          whileTap={{ scale: 0.85 }}
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`More ${label.toLowerCase()}`}
          className="grid h-10 w-10 place-items-center rounded-full bg-teal text-white shadow-soft transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-35"
        >
          <Plus className="h-4 w-4" strokeWidth={2.5} />
        </motion.button>
      </span>
    </div>
  )
}

function Summary({ quote, onBook, onReset }) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-teal-900 p-6 text-white shadow-lift sm:p-8">
      <div className="absolute -right-16 -top-20 h-56 w-56 animate-blob rounded-full bg-teal-600/70 blur-2xl" aria-hidden="true" />
      <div className="absolute -bottom-24 -left-10 h-56 w-56 animate-blob rounded-full bg-mint/20 blur-2xl [animation-delay:-6s]" aria-hidden="true" />
      <Sparkle className="absolute right-6 top-6 h-5 w-5 animate-twinkle text-mint" />
      <Sparkle className="absolute right-14 top-14 h-2.5 w-2.5 animate-twinkle text-mint-200 [animation-delay:1.3s]" />

      <div className="relative">
        <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-mint">Your instant estimate</p>
        <div className="mt-3 flex items-end gap-2">
          <motion.span
            key={quote.total}
            initial={{ scale: 0.96 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 12 }}
            className="origin-left font-display text-6xl font-extrabold leading-none tracking-tight sm:text-7xl"
            aria-hidden="true"
          >
            <AnimatedNumber value={quote.total} />
          </motion.span>
          <span className="mb-2 text-sm text-mint-200">/ visit</span>
        </div>
        <p className="sr-only" aria-live="polite">
          Estimated total {money(quote.total)} per visit
        </p>
        <AnimatePresence>
          {quote.discount > 0 && (
            <motion.p
              initial={{ opacity: 0, y: -6, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -6, height: 0 }}
              className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-mint px-3 py-1 text-xs font-bold text-teal-900"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> You&rsquo;re saving {money(quote.discount)} every visit
            </motion.p>
          )}
        </AnimatePresence>

        <ul className="mt-6 space-y-0 border-t border-white/10 pt-4 text-sm" aria-label="Price breakdown">
          <AnimatePresence initial={false}>
            {quote.lines.map((l) => (
              <motion.li
                key={l.id}
                layout
                initial={{ opacity: 0, height: 0, x: -10 }}
                animate={{ opacity: 1, height: 'auto', x: 0 }}
                exit={{ opacity: 0, height: 0, x: 10 }}
                transition={{ duration: 0.35, ease }}
                className="overflow-hidden"
              >
                <span className="flex items-center justify-between gap-4 py-1.5">
                  <span className={l.amount < 0 ? 'text-mint' : 'text-white/75'}>{l.label}</span>
                  <span className={`font-semibold tabular-nums ${l.amount < 0 ? 'text-mint' : ''}`}>
                    {l.amount > 0 && l.id !== 'base' ? '+' : ''}
                    {money(l.amount)}
                  </span>
                </span>
              </motion.li>
            ))}
          </AnimatePresence>
          <motion.li layout className="mt-2 flex items-center justify-between border-t border-dashed border-white/20 pt-3 font-display text-base font-bold">
            <span>Estimated total</span>
            <AnimatedNumber value={quote.total} />
          </motion.li>
        </ul>

        <motion.button
          type="button"
          onClick={onBook}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="group mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-mint px-6 py-4 font-display text-base font-bold text-teal-900 shadow-[0_12px_30px_-10px_rgba(127,224,195,0.7)] transition hover:bg-mint-300"
        >
          Book this clean
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </motion.button>

        <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-white/65">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Instant estimate — final quote confirmed after a few details.
        </p>
        <button
          type="button"
          onClick={onReset}
          className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-white/60 underline-offset-4 transition hover:text-white hover:underline"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" /> Start over
        </button>
      </div>
    </div>
  )
}

export default function Calculator({ calc, setCalc, onBook }) {
  const quote = useMemo(() => computeQuote(calc), [calc])
  const set = (patch) => setCalc((c) => ({ ...c, ...patch }))
  const toggleExtra = (id) =>
    setCalc((c) => ({ ...c, extras: c.extras.includes(id) ? c.extras.filter((e) => e !== id) : [...c.extras, id] }))

  return (
    <section id="calculator" className="relative isolate scroll-mt-20 overflow-hidden py-20 sm:py-28">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute left-[-10%] top-20 h-[460px] w-[460px] animate-blob bg-mint-200/60 blur-3xl" />
        <div className="absolute bottom-10 right-[-8%] h-[420px] w-[420px] animate-blob bg-[#d7efff]/70 blur-3xl [animation-delay:-7s]" />
      </div>

      <div className="container-x">
        <SectionHeading
          center
          icon={CalcIcon}
          eyebrow="Instant price calculator"
          title="Your price, before your coffee cools."
          lead="Four quick taps and you'll see exactly what your clean costs — itemized, honest, and updated live as you go."
        />

        <div className="mt-14 grid items-start gap-6 lg:grid-cols-[1.35fr_1fr] lg:gap-8">
          <Reveal className="card space-y-10 p-6 sm:p-9">
            <Step n={1} title="Tell us about your home" hint="Start: 1 bed / 1 bath">
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-1">
                <Stepper label="Bedrooms" note="+$25 each extra" icon={BedDouble} value={calc.bedrooms} min={1} max={8} onChange={(v) => set({ bedrooms: v })} />
                <Stepper label="Bathrooms" note="+$20 each extra" icon={Bath} value={calc.bathrooms} min={1} max={6} onChange={(v) => set({ bathrooms: v })} />
              </div>
            </Step>

            <Step n={2} title="Pick your clean">
              <div className="grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label="Clean type">
                {CLEAN_TYPES.map((t) => {
                  const Icon = TYPE_ICONS[t.id]
                  const selected = calc.type === t.id
                  return (
                    <motion.button
                      key={t.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => set({ type: t.id })}
                      whileHover={{ y: -4 }}
                      whileTap={{ scale: 0.97 }}
                      className={`relative flex flex-col rounded-3xl p-4 text-left ring-1 transition-colors duration-300 ${
                        selected ? 'bg-mint-100 ring-2 ring-teal' : 'bg-cream ring-teal/10 hover:ring-teal/30'
                      }`}
                    >
                      <span className="flex items-center justify-between">
                        <span
                          className={`grid h-11 w-11 place-items-center rounded-2xl transition-colors ${
                            selected ? 'bg-teal text-mint' : 'bg-white text-teal shadow-soft'
                          }`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span
                          className={`grid h-6 w-6 place-items-center rounded-full border-2 transition ${
                            selected ? 'border-teal bg-teal text-white' : 'border-teal/25 bg-white'
                          }`}
                        >
                          <AnimatePresence>
                            {selected && (
                              <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                                <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </span>
                      </span>
                      <span className="mt-4 font-display text-base font-bold">{t.label}</span>
                      <span className="mt-1 text-xs leading-relaxed text-charcoal-light">{t.blurb}</span>
                      <span className="mt-3 text-xs font-semibold text-teal">{t.multiplier === 1 ? 'Standard rate' : `${t.multiplier}× standard rate`}</span>
                    </motion.button>
                  )
                })}
              </div>
            </Step>

            <Step n={3} title="How often?" hint="Recurring saves up to 15%">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="radiogroup" aria-label="Frequency">
                {FREQUENCIES.map((f) => {
                  const selected = calc.frequency === f.id
                  return (
                    <motion.button
                      key={f.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => set({ frequency: f.id })}
                      whileTap={{ scale: 0.94 }}
                      className={`relative flex flex-col items-center gap-1 rounded-2xl px-3 py-3 font-display text-sm font-semibold transition-colors duration-300 ${
                        selected ? 'text-white' : 'bg-cream text-charcoal ring-1 ring-teal/15 hover:bg-mint-100'
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="freq-pill"
                          className="absolute inset-0 rounded-2xl bg-teal shadow-soft"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        />
                      )}
                      <span className="relative">{f.label}</span>
                      <span
                        className={`relative rounded-full px-2 py-0.5 text-[11px] font-bold ${
                          f.discount > 0
                            ? selected
                              ? 'bg-mint text-teal-900'
                              : 'bg-mint-200 text-teal-800'
                            : selected
                              ? 'bg-white/15 text-white/80'
                              : 'bg-white text-charcoal-light'
                        }`}
                      >
                        {f.discount > 0 ? `Save ${Math.round(f.discount * 100)}%` : 'Single visit'}
                      </span>
                    </motion.button>
                  )
                })}
              </div>
            </Step>

            <Step n={4} title="Any extras?" hint="Optional">
              <div className="grid gap-3 sm:grid-cols-2">
                {EXTRAS.map((e) => {
                  const Icon = EXTRA_ICONS[e.id]
                  const checked = calc.extras.includes(e.id)
                  return (
                    <label
                      key={e.id}
                      className={`group flex cursor-pointer items-center gap-3 rounded-3xl p-3 pr-4 ring-1 transition duration-300 hover:-translate-y-0.5 has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-mint-400/70 ${
                        checked ? 'bg-mint-100 ring-2 ring-teal' : 'bg-cream ring-teal/10 hover:ring-teal/30'
                      }`}
                    >
                      <input type="checkbox" className="sr-only" checked={checked} onChange={() => toggleExtra(e.id)} />
                      <span
                        className={`grid h-11 w-11 place-items-center rounded-2xl transition ${
                          checked ? 'bg-teal text-mint' : 'bg-white text-teal shadow-soft group-hover:rotate-[-6deg]'
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="flex-1">
                        <span className="block font-display text-[15px] font-semibold">{e.label}</span>
                        <span className="text-xs font-semibold text-teal">+{money(e.price)}</span>
                      </span>
                      <span
                        className={`grid h-6 w-6 place-items-center rounded-lg border-2 transition ${
                          checked ? 'border-teal bg-teal text-white' : 'border-teal/25 bg-white'
                        }`}
                        aria-hidden="true"
                      >
                        <AnimatePresence>
                          {checked && (
                            <motion.span initial={{ scale: 0, rotate: -45 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }}>
                              <Check className="h-3.5 w-3.5" strokeWidth={3.5} />
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </span>
                    </label>
                  )
                })}
              </div>
            </Step>
          </Reveal>

          <Reveal delay={0.1} className="lg:sticky lg:top-24">
            <Summary quote={quote} onBook={() => onBook(quote)} onReset={() => setCalc(DEFAULT_CALC)} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
