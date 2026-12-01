import { motion } from 'framer-motion'

export const ease = [0.22, 1, 0.36, 1]

export default function Reveal({ children, delay = 0, y = 28, className = '', as = 'div' }) {
  const Comp = motion[as] ?? motion.div
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease, delay }}
    >
      {children}
    </Comp>
  )
}

export function SectionHeading({ eyebrow, title, lead, center = false, icon: Icon }) {
  return (
    <Reveal className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <span className="eyebrow">
        {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
        {eyebrow}
      </span>
      <h2 className="section-title text-balance">{title}</h2>
      {lead && <p className={`section-lead ${center ? 'mx-auto' : ''}`}>{lead}</p>}
    </Reveal>
  )
}
