import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, ArrowRight } from 'lucide-react'
import { NAV_LINKS } from '../lib/data'
import { scrollToId } from '../lib/scroll'
import { Logo } from './Sparkle'

function useActiveSection(ids) {
  const [active, setActive] = useState(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [ids])
  return active
}

const ids = NAV_LINKS.map((l) => l.id)

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(ids)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (e, id) => {
    e.preventDefault()
    setOpen(false)
    scrollToId(id)
  }

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-500 ${
        scrolled ? 'bg-cream/75 shadow-[0_8px_30px_-18px_rgba(11,110,95,0.35)] backdrop-blur-xl' : 'bg-cream/40 backdrop-blur-md'
      }`}
    >
      <nav className="container-x flex h-[72px] items-center justify-between gap-4" aria-label="Main">
        <a href="#top" onClick={(e) => go(e, 'top')} aria-label="Betty's Best — back to top">
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 rounded-full bg-white/60 p-1 ring-1 ring-teal/10 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.id} className="relative">
              <a
                href={`#${l.id}`}
                onClick={(e) => go(e, l.id)}
                className={`relative z-10 block rounded-full px-4 py-2 font-display text-sm font-medium transition-colors ${
                  active === l.id ? 'text-teal-900' : 'text-charcoal-light hover:text-teal-800'
                }`}
              >
                {l.label}
              </a>
              {active === l.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-mint-200"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href="#calculator" onClick={(e) => go(e, 'calculator')} className="btn-primary group hidden !px-5 !py-2.5 sm:inline-flex">
            Get My Price
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full bg-white text-teal-800 ring-1 ring-teal/15 transition hover:bg-mint-100 lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-teal/10 bg-cream/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="container-x flex flex-col gap-1 py-4">
              {NAV_LINKS.map((l, i) => (
                <motion.li key={l.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>
                  <a
                    href={`#${l.id}`}
                    onClick={(e) => go(e, l.id)}
                    className="block rounded-2xl px-4 py-3 font-display text-base font-medium text-charcoal hover:bg-mint-100"
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
              <li className="pt-2">
                <a href="#calculator" onClick={(e) => go(e, 'calculator')} className="btn-primary w-full">
                  Get My Price <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
