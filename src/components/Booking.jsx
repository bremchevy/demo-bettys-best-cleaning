import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Send, CalendarDays, Calculator, AlertCircle, PenLine, RotateCcw, Sparkles } from 'lucide-react'
import { BOOKING_SERVICES } from '../lib/data'
import { money } from '../lib/pricing'
import { scrollToId } from '../lib/scroll'
import Reveal, { SectionHeading, ease } from './Reveal'
import Sparkle from './Sparkle'

const todayISO = () => {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

const EMPTY = { name: '', contact: '', service: '', date: '', notes: '' }

function validate(v) {
  const errors = {}
  if (v.name.trim().length < 2) errors.name = 'Please tell us your name.'
  const contact = v.contact.trim()
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contact)
  const digits = contact.replace(/\D/g, '')
  const isPhone = /^[\d\s()+.-]+$/.test(contact) && digits.length >= 10 && digits.length <= 11
  if (!contact) errors.contact = 'We need an email or phone number to confirm.'
  else if (!isEmail && !isPhone) errors.contact = 'That doesn’t look like a valid email or 10-digit phone number.'
  if (!v.service) errors.service = 'Pick the service you’re interested in.'
  if (!v.date) errors.date = 'Choose a preferred date.'
  else if (v.date < todayISO()) errors.date = 'Please pick today or a future date.'
  return errors
}

function Field({ id, label, error, children, optional }) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label} {optional && <span className="font-normal text-charcoal-light">(optional)</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, height: 0, y: -4 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-[#c2412c]"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

function SummaryBox({ summary }) {
  return (
    <div className="rounded-3xl bg-gradient-to-br from-mint-100 to-cream p-5 ring-1 ring-teal/10">
      <div className="flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 font-display text-sm font-semibold text-teal-800">
          <Calculator className="h-4 w-4" aria-hidden="true" /> Your calculator summary
        </p>
        <button
          type="button"
          onClick={() => scrollToId('calculator')}
          className="inline-flex items-center gap-1 text-xs font-semibold text-teal underline-offset-4 hover:underline"
        >
          <PenLine className="h-3.5 w-3.5" aria-hidden="true" /> {summary ? 'Edit' : 'Open calculator'}
        </button>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        {summary ? (
          <motion.div
            key={JSON.stringify(summary)}
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease }}
            className="mt-4"
          >
            <dl className="grid grid-cols-2 gap-3 text-sm">
              {[
                ['Home', summary.home],
                ['Clean', summary.type],
                ['Frequency', summary.frequency],
                ['Extras', summary.extras.length ? summary.extras.join(', ') : 'None'],
              ].map(([k, v]) => (
                <div key={k} className="rounded-2xl bg-white/80 p-3">
                  <dt className="text-xs text-charcoal-light">{k}</dt>
                  <dd className="mt-0.5 font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-3 flex items-center justify-between rounded-2xl bg-teal px-4 py-3 text-white">
              <span className="text-sm text-white/80">Instant estimate</span>
              <span className="font-display text-2xl font-extrabold">
                {money(summary.total)}
                <span className="ml-1 text-xs font-medium text-mint-200">/ visit</span>
              </span>
            </div>
          </motion.div>
        ) : (
          <motion.p key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-3 text-sm text-charcoal-light">
            No estimate attached yet. Use the calculator and hit &ldquo;Book this clean&rdquo; to pre-fill this request — or just tell us
            about your space in the notes.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

function Success({ name, onReset }) {
  const burst = useMemo(() => Array.from({ length: 10 }, (_, i) => (i / 10) * Math.PI * 2), [])
  return (
    <motion.div
      key="success"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease }}
      className="flex min-h-[520px] flex-col items-center justify-center px-6 py-14 text-center"
      role="status"
      aria-live="polite"
    >
      <div className="relative">
        {burst.map((a, i) => (
          <motion.span
            key={i}
            className="absolute left-1/2 top-1/2 text-mint-500"
            initial={{ x: '-50%', y: '-50%', scale: 0, opacity: 1 }}
            animate={{ x: `calc(-50% + ${Math.cos(a) * 90}px)`, y: `calc(-50% + ${Math.sin(a) * 90}px)`, scale: [0, 1.2, 0], opacity: [1, 1, 0] }}
            transition={{ duration: 1.1, delay: 0.25, ease: 'easeOut' }}
            aria-hidden="true"
          >
            <Sparkle className={i % 2 ? 'h-3 w-3' : 'h-5 w-5'} />
          </motion.span>
        ))}
        <motion.span
          initial={{ scale: 0, rotate: -120 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 15, delay: 0.1 }}
          className="relative grid h-24 w-24 place-items-center rounded-full bg-teal text-white shadow-lift ring-8 ring-mint-200"
        >
          <svg viewBox="0 0 24 24" className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.45 }} />
          </svg>
        </motion.span>
      </div>
      <motion.h3 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-10 text-3xl font-bold">
        You&rsquo;re all set, {name.trim().split(' ')[0]}!
      </motion.h3>
      <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="mt-3 max-w-md text-charcoal-light">
        In the real site, Betty&rsquo;s team would now confirm your details and lock in your date. This is a concept demo, so nothing
        was sent and no information was stored.
      </motion.p>
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.75 }}
        type="button"
        onClick={onReset}
        className="btn-ghost mt-8"
      >
        <RotateCcw className="h-4 w-4" aria-hidden="true" /> Start a new request
      </motion.button>
    </motion.div>
  )
}

export default function Booking({ prefill }) {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState(false)
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    if (prefill?.service) {
      setValues((v) => ({ ...v, service: prefill.service }))
      setStatus('idle')
    }
  }, [prefill])

  const update = (key) => (e) => {
    const next = { ...values, [key]: e.target.value }
    setValues(next)
    if (touched) setErrors(validate(next))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    setTouched(true)
    if (Object.keys(errs).length) {
      document.getElementById(`book-${Object.keys(errs)[0]}`)?.focus()
      return
    }
    setStatus('sending')
    setTimeout(() => setStatus('done'), 900)
  }

  const reset = () => {
    setValues(EMPTY)
    setErrors({})
    setTouched(false)
    setStatus('idle')
  }

  const fieldProps = (key) => ({
    id: `book-${key}`,
    name: key,
    value: values[key],
    onChange: update(key),
    'aria-invalid': !!errors[key],
    'aria-describedby': errors[key] ? `book-${key}-error` : undefined,
    className: `field ${errors[key] ? 'field-error' : ''}`,
  })

  return (
    <section id="book" className="relative isolate scroll-mt-20 overflow-hidden bg-white py-20 sm:py-28">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute -left-24 bottom-0 h-96 w-96 animate-blob bg-mint-200/50 blur-3xl" />
      </div>
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.3fr]">
        <div>
          <SectionHeading
            icon={CalendarDays}
            eyebrow="Book a clean"
            title="Send your request in under a minute."
            lead="Pick a date that works, add any details, and we'll confirm the rest. Your estimate comes along for the ride."
          />
          <Reveal delay={0.1}>
            <ul className="mt-8 space-y-3 text-[15px]">
              {['No payment needed to request', 'We confirm the final price before your clean', 'Reschedule easily if plans change'].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-mint text-teal-900">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="card overflow-hidden ring-teal/10">
          <AnimatePresence mode="wait" initial={false}>
            {status === 'done' ? (
              <Success name={values.name} onReset={reset} />
            ) : (
              <motion.form
                key="form"
                noValidate
                onSubmit={onSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="space-y-5 p-6 sm:p-9"
                aria-label="Booking request"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="book-name" label="Your name" error={errors.name}>
                    <input type="text" autoComplete="name" placeholder="e.g. Jordan Smith" {...fieldProps('name')} />
                  </Field>
                  <Field id="book-contact" label="Email or phone" error={errors.contact}>
                    <input type="text" autoComplete="email" inputMode="email" placeholder="you@email.com" {...fieldProps('contact')} />
                  </Field>
                  <Field id="book-service" label="Service" error={errors.service}>
                    <select {...fieldProps('service')} className={`${fieldProps('service').className} appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%230b6e5f' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")] bg-[length:18px] bg-[right_1rem_center] bg-no-repeat pr-10`}>
                      <option value="">Choose a service…</option>
                      {BOOKING_SERVICES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field id="book-date" label="Preferred date" error={errors.date}>
                    <input type="date" min={todayISO()} {...fieldProps('date')} />
                  </Field>
                </div>

                <SummaryBox summary={prefill?.summary} />

                <Field id="book-notes" label="Notes" optional>
                  <textarea
                    rows={4}
                    placeholder="Pets, parking, access instructions, rooms to focus on…"
                    {...fieldProps('notes')}
                    className="field resize-y"
                  />
                </Field>

                <div className="flex flex-col-reverse items-center justify-between gap-4 pt-1 sm:flex-row">
                  <p className="text-xs text-charcoal-light">Demo only — nothing is sent or stored.</p>
                  <motion.button
                    type="submit"
                    disabled={status === 'sending'}
                    whileTap={{ scale: 0.97 }}
                    className="btn-primary group w-full !px-8 !py-4 text-base disabled:opacity-80 sm:w-auto"
                  >
                    {status === 'sending' ? (
                      <>
                        <motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}>
                          <Sparkles className="h-5 w-5" aria-hidden="true" />
                        </motion.span>
                        Sending…
                      </>
                    ) : (
                      <>
                        Request my booking
                        <Send className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                      </>
                    )}
                  </motion.button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  )
}
