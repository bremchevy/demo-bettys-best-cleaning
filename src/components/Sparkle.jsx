export default function Sparkle({ className = '', style }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true" fill="currentColor">
      <path d="M12 0c.9 6.2 3.8 9.1 12 12-8.2 2.9-11.1 5.8-12 12-.9-6.2-3.8-9.1-12-12 8.2-2.9 11.1-5.8 12-12z" />
    </svg>
  )
}

export function Logo({ light = false }) {
  return (
    <span className="group inline-flex items-center gap-2.5">
      <span className="relative grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-teal-600 to-teal-800 shadow-soft transition-transform duration-500 group-hover:rotate-[18deg] group-hover:scale-105">
        <Sparkle className="h-5 w-5 text-mint" />
        <Sparkle className="absolute right-1.5 top-1.5 h-2 w-2 text-cream animate-twinkle" />
      </span>
      <span className={`font-display text-lg font-bold leading-none tracking-tight ${light ? 'text-white' : 'text-teal-900'}`}>
        Betty&rsquo;s Best
        <span className={`block text-[10px] font-semibold uppercase tracking-[0.22em] ${light ? 'text-mint' : 'text-teal-600'}`}>
          Cleaning Services
        </span>
      </span>
    </span>
  )
}
