import { motion } from 'framer-motion'
import { TRUST } from '../lib/data'
import { ease } from './Reveal'

export default function TrustStrip() {
  return (
    <section aria-label="Our promises" className="bg-white pb-4 pt-4">
      <ul className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TRUST.map(({ icon: Icon, title, text }, i) => (
          <motion.li
            key={title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, ease, delay: i * 0.08 }}
            className="group flex items-start gap-4 rounded-3xl bg-cream p-5 ring-1 ring-teal/5 transition duration-300 hover:-translate-y-1 hover:bg-mint-100 hover:shadow-soft"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-teal shadow-soft transition duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:bg-teal group-hover:text-mint">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-[15px] font-semibold leading-snug">{title}</p>
              <p className="mt-1 text-sm text-charcoal-light">{text}</p>
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
