export const BASE_PRICE = 120
export const EXTRA_BEDROOM = 25
export const EXTRA_BATHROOM = 20

export const CLEAN_TYPES = [
  {
    id: 'regular',
    label: 'Regular',
    title: 'Regular clean',
    multiplier: 1,
    blurb: 'Dusting, floors, kitchen & bathrooms — the weekly reset.',
    service: 'Regular House Cleaning',
  },
  {
    id: 'deep',
    label: 'Deep',
    title: 'Deep clean',
    multiplier: 1.5,
    blurb: 'Baseboards, grout, buildup and the spots nobody sees.',
    service: 'Deep Cleaning',
  },
  {
    id: 'move',
    label: 'Move-in / out',
    title: 'Move-in / out clean',
    multiplier: 1.6,
    blurb: 'Empty-home, top-to-bottom. Keys-ready and inspection-ready.',
    service: 'Move-In/Move-Out',
  },
]

export const FREQUENCIES = [
  { id: 'once', label: 'One-time', discount: 0 },
  { id: 'weekly', label: 'Weekly', discount: 0.15 },
  { id: 'biweekly', label: 'Bi-weekly', discount: 0.1 },
  { id: 'monthly', label: 'Monthly', discount: 0.05 },
]

export const EXTRAS = [
  { id: 'oven', label: 'Inside oven', price: 25 },
  { id: 'fridge', label: 'Inside fridge', price: 20 },
  { id: 'windows', label: 'Interior windows', price: 30 },
  { id: 'laundry', label: 'Laundry', price: 15 },
]

export const DEFAULT_CALC = {
  bedrooms: 2,
  bathrooms: 1,
  type: 'regular',
  frequency: 'once',
  extras: [],
}

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`

export function computeQuote({ bedrooms, bathrooms, type, frequency, extras }) {
  const cleanType = CLEAN_TYPES.find((t) => t.id === type) ?? CLEAN_TYPES[0]
  const freq = FREQUENCIES.find((f) => f.id === frequency) ?? FREQUENCIES[0]
  const lines = [{ id: 'base', label: 'Base clean · 1 bed, 1 bath', amount: BASE_PRICE }]

  const extraBeds = Math.max(0, bedrooms - 1)
  const extraBaths = Math.max(0, bathrooms - 1)
  if (extraBeds) {
    lines.push({ id: 'beds', label: `${plural(extraBeds, 'extra bedroom')} × $${EXTRA_BEDROOM}`, amount: extraBeds * EXTRA_BEDROOM })
  }
  if (extraBaths) {
    lines.push({ id: 'baths', label: `${plural(extraBaths, 'extra bathroom')} × $${EXTRA_BATHROOM}`, amount: extraBaths * EXTRA_BATHROOM })
  }

  const home = BASE_PRICE + extraBeds * EXTRA_BEDROOM + extraBaths * EXTRA_BATHROOM
  const uplift = Math.round(home * (cleanType.multiplier - 1))
  if (uplift) {
    lines.push({ id: 'type', label: `${cleanType.title} × ${cleanType.multiplier}`, amount: uplift })
  }

  let extrasTotal = 0
  EXTRAS.filter((e) => extras.includes(e.id)).forEach((e) => {
    extrasTotal += e.price
    lines.push({ id: `extra-${e.id}`, label: e.label, amount: e.price })
  })

  const subtotal = home + uplift + extrasTotal
  const discount = Math.round(subtotal * freq.discount)
  if (discount) {
    lines.push({ id: 'discount', label: `${freq.label} savings −${Math.round(freq.discount * 100)}%`, amount: -discount })
  }

  return {
    lines,
    subtotal,
    discount,
    total: subtotal - discount,
    cleanType,
    frequency: freq,
    extras: EXTRAS.filter((e) => extras.includes(e.id)),
    bedrooms,
    bathrooms,
  }
}

export const money = (n) => `${n < 0 ? '−' : ''}$${Math.abs(n).toLocaleString('en-CA')}`

export function summarizeQuote(q) {
  return {
    home: `${plural(q.bedrooms, 'bedroom')} · ${plural(q.bathrooms, 'bathroom')}`,
    type: q.cleanType.title,
    frequency: q.frequency.label,
    extras: q.extras.map((e) => e.label),
    total: q.total,
    service: q.cleanType.service,
  }
}
