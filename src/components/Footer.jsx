import { NAV_LINKS } from '../lib/data'
import { scrollToId } from '../lib/scroll'
import { Logo } from './Sparkle'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-teal-900 pb-10 pt-16 text-white/80">
      <div className="absolute -right-24 -top-24 h-72 w-72 animate-blob bg-teal-600/50 blur-3xl" aria-hidden="true" />
      <div className="container-x relative">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Logo light />
            <p className="mt-4 text-sm leading-relaxed text-white/65">
              House and commercial cleaning for Courtenay, Comox, Cumberland and the wider Comox Valley, BC.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-3 text-sm sm:grid-cols-3">
              {[...NAV_LINKS, { id: 'book', label: 'Book a clean' }].map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToId(l.id)
                    }}
                    className="transition hover:text-mint"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-12 border-t border-white/10 pt-6 text-xs leading-relaxed text-white/55">
          <p>
            Concept preview created by <span className="font-semibold text-mint">Brem Chevy (Zynra Studio)</span>. Demo only — no real
            enquiries are collected.
          </p>
        </div>
      </div>
    </footer>
  )
}
