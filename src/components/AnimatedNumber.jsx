import { useEffect, useRef } from 'react'
import { animate, useReducedMotion } from 'framer-motion'
import { money } from '../lib/pricing'

export default function AnimatedNumber({ value, className = '' }) {
  const ref = useRef(null)
  const shown = useRef(value)
  const reduce = useReducedMotion()

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (reduce) {
      shown.current = value
      node.textContent = money(value)
      return
    }
    const controls = animate(shown.current, value, {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        shown.current = v
        node.textContent = money(Math.round(v))
      },
    })
    return () => controls.stop()
  }, [value, reduce])

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {money(value)}
    </span>
  )
}
