import { motion, useReducedMotion } from 'framer-motion'
import Sparkle from './Sparkle'

function seeded(i) {
  const x = Math.sin(i * 9301 + 49297) * 233280
  return x - Math.floor(x)
}

const BUBBLES = Array.from({ length: 16 }, (_, i) => ({
  left: `${Math.round(seeded(i) * 96)}%`,
  size: 10 + Math.round(seeded(i + 40) * 38),
  duration: 9 + seeded(i + 80) * 9,
  delay: seeded(i + 120) * 10,
  sway: 10 + seeded(i + 160) * 26,
}))

const SPARKLES = [
  { top: '14%', left: '8%', size: 18, delay: 0 },
  { top: '30%', left: '46%', size: 12, delay: 1.2 },
  { top: '68%', left: '4%', size: 14, delay: 0.6 },
  { top: '10%', left: '88%', size: 20, delay: 1.8 },
  { top: '78%', left: '52%', size: 10, delay: 2.4 },
  { top: '56%', left: '94%', size: 14, delay: 0.9 },
]

export default function Bubbles() {
  const reduce = useReducedMotion()
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {BUBBLES.map((b, i) =>
        reduce ? (
          <span
            key={i}
            className="absolute rounded-full border border-white/80 bg-gradient-to-br from-white/90 via-mint-100/40 to-mint/20"
            style={{ left: b.left, top: `${10 + seeded(i + 200) * 80}%`, width: b.size, height: b.size, opacity: 0.6 }}
          />
        ) : (
          <motion.span
            key={i}
            className="absolute bottom-[-60px] rounded-full border border-white/80 bg-gradient-to-br from-white/90 via-mint-100/40 to-mint/20 shadow-[inset_-3px_-4px_8px_rgba(127,224,195,0.35)]"
            style={{ left: b.left, width: b.size, height: b.size }}
            initial={{ y: 0, opacity: 0 }}
            animate={{ y: [0, -760], x: [0, b.sway, -b.sway, 0], opacity: [0, 0.9, 0.9, 0] }}
            transition={{ duration: b.duration, delay: b.delay, repeat: Infinity, ease: 'linear', times: [0, 0.15, 0.85, 1] }}
          >
            <span className="absolute left-[22%] top-[18%] h-[22%] w-[22%] rounded-full bg-white" />
          </motion.span>
        ),
      )}
      {SPARKLES.map((s, i) => (
        <Sparkle
          key={i}
          className="absolute animate-twinkle text-mint-500"
          style={{ top: s.top, left: s.left, width: s.size, height: s.size, animationDelay: `${s.delay}s` }}
        />
      ))}
    </div>
  )
}
