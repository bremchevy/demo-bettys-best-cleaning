import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ClipboardCheck } from 'lucide-react'
import { ROOMS } from '../lib/data'
import Reveal, { SectionHeading, ease } from './Reveal'

export default function Included() {
  const [active, setActive] = useState(ROOMS[0].id)
  const room = ROOMS.find((r) => r.id === active)
  const RoomIcon = room.icon

  const onKey = (e, i) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const next = (i + (e.key === 'ArrowRight' ? 1 : -1) + ROOMS.length) % ROOMS.length
    setActive(ROOMS[next].id)
    document.getElementById(`tab-${ROOMS[next].id}`)?.focus()
  }

  return (
    <section id="included" className="scroll-mt-24 bg-white py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          icon={ClipboardCheck}
          eyebrow="What's included"
          title="A checklist we actually check."
          lead="Every regular clean follows the same room-by-room routine, so you always know what you're getting. Deep and move-out cleans go further."
        />

        <Reveal className="mt-12">
          <div role="tablist" aria-label="Rooms" className="inline-flex max-w-full gap-1 overflow-x-auto rounded-full bg-cream p-1.5 ring-1 ring-teal/10">
            {ROOMS.map((r, i) => {
              const Icon = r.icon
              const selected = r.id === active
              return (
                <button
                  key={r.id}
                  id={`tab-${r.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`panel-${r.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(r.id)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={`relative flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 font-display text-sm font-semibold transition-colors sm:px-5 ${
                    selected ? 'text-white' : 'text-charcoal-light hover:text-teal-800'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="room-pill"
                      className="absolute inset-0 rounded-full bg-teal shadow-soft"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <Icon className="relative h-4 w-4" aria-hidden="true" />
                  <span className="relative">{r.label}</span>
                </button>
              )
            })}
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[0.8fr_1.6fr]">
            <AnimatePresence mode="wait">
              <motion.div
                key={room.id + '-intro'}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.4, ease }}
                className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-700 to-teal-900 p-8 text-white"
              >
                <div className="absolute -bottom-16 -right-16 h-52 w-52 animate-blob bg-mint/25 blur-2xl" aria-hidden="true" />
                <span className="relative grid h-16 w-16 place-items-center rounded-3xl bg-white/10 text-mint ring-1 ring-white/20">
                  <RoomIcon className="h-8 w-8" aria-hidden="true" />
                </span>
                <h3 className="relative mt-6 text-2xl font-bold text-white">{room.label}</h3>
                <p className="relative mt-2 text-white/75">{room.blurb}</p>
                <p className="relative mt-8 font-display text-5xl font-extrabold text-mint">{room.tasks.length}</p>
                <p className="relative text-sm text-white/70">tasks, every single visit</p>
              </motion.div>
            </AnimatePresence>

            <div id={`panel-${room.id}`} role="tabpanel" aria-labelledby={`tab-${room.id}`} className="rounded-3xl bg-cream p-6 ring-1 ring-teal/5 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.ul
                  key={room.id}
                  className="grid gap-3 sm:grid-cols-2"
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  variants={{ show: { transition: { staggerChildren: 0.05 } }, exit: { opacity: 0, transition: { duration: 0.15 } } }}
                >
                  {room.tasks.map((t) => (
                    <motion.li
                      key={t}
                      variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.35, ease } } }}
                      className="group flex items-start gap-3 rounded-2xl bg-white p-4 shadow-[0_4px_14px_-8px_rgba(11,110,95,0.25)] transition hover:-translate-y-0.5 hover:shadow-soft"
                    >
                      <motion.span
                        variants={{ hidden: { scale: 0, rotate: -90 }, show: { scale: 1, rotate: 0, transition: { type: 'spring', stiffness: 400, damping: 18 } } }}
                        className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-mint text-teal-900 transition group-hover:bg-teal group-hover:text-white"
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={3.5} aria-hidden="true" />
                      </motion.span>
                      <span className="text-[15px] leading-snug">{t}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
