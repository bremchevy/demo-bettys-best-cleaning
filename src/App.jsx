import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Banner from './components/Banner'
import Nav from './components/Nav'
import Hero from './components/Hero'
import TrustStrip from './components/TrustStrip'
import Services from './components/Services'
import Calculator from './components/Calculator'
import Included from './components/Included'
import HowItWorks from './components/HowItWorks'
import Reviews from './components/Reviews'
import FAQ from './components/FAQ'
import Booking from './components/Booking'
import Footer from './components/Footer'
import { DEFAULT_CALC, summarizeQuote } from './lib/pricing'
import { scrollToId } from './lib/scroll'

export default function App() {
  const [calc, setCalc] = useState(DEFAULT_CALC)
  const [prefill, setPrefill] = useState(null)

  const bookQuote = (quote) => {
    const summary = summarizeQuote(quote)
    const service = quote.frequency.id !== 'once' && quote.cleanType.id === 'regular' ? 'Recurring Plans' : summary.service
    setPrefill({ summary, service })
    requestAnimationFrame(() => scrollToId('book'))
  }

  const pickService = (s) => {
    if (s.calcType) {
      setCalc((c) => ({ ...c, type: s.calcType, frequency: s.frequency ?? c.frequency }))
      scrollToId('calculator')
    } else {
      setPrefill((p) => ({ summary: p?.summary ?? null, service: 'Commercial' }))
      scrollToId('book')
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-teal focus:px-5 focus:py-3 focus:text-white"
      >
        Skip to content
      </a>
      <Banner />
      <Nav />
      <main id="main">
        <Hero />
        <TrustStrip />
        <Services onPick={pickService} />
        <Calculator calc={calc} setCalc={setCalc} onBook={bookQuote} />
        <Included />
        <HowItWorks />
        <Reviews />
        <FAQ />
        <Booking prefill={prefill} />
      </main>
      <Footer />
    </MotionConfig>
  )
}
