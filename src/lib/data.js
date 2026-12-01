import {
  Home,
  Sparkles,
  Truck,
  Building2,
  CalendarHeart,
  MapPin,
  SprayCan,
  CalendarClock,
  ShieldCheck,
  ChefHat,
  Bath,
  BedDouble,
  Sofa,
} from 'lucide-react'

export const NAV_LINKS = [
  { id: 'services', label: 'Services' },
  { id: 'calculator', label: 'Calculator' },
  { id: 'included', label: "What's Included" },
  { id: 'reviews', label: 'Reviews' },
  { id: 'faq', label: 'FAQ' },
]

export const TRUST = [
  { icon: MapPin, title: 'Locally owned in the Comox Valley', text: 'Neighbours cleaning for neighbours.' },
  { icon: SprayCan, title: 'Supplies included', text: 'We bring everything — just open the door.' },
  { icon: CalendarClock, title: 'Flexible scheduling', text: 'Mornings, afternoons, weekly or one-off.' },
  { icon: ShieldCheck, title: 'Satisfaction guaranteed', text: "Missed a spot? We'll come back and fix it." },
]

export const SERVICES = [
  {
    id: 'regular',
    icon: Home,
    title: 'Regular House Cleaning',
    text: 'A dependable top-to-bottom tidy that keeps kitchens gleaming, bathrooms fresh and floors spotless between busy weeks.',
    tag: 'Most popular',
    calcType: 'regular',
    tint: 'from-mint-200 to-mint-100',
  },
  {
    id: 'deep',
    icon: Sparkles,
    title: 'Deep Cleaning',
    text: 'Baseboards, grout, inside the microwave, behind the toilet — the detailed reset your home has been waiting for.',
    calcType: 'deep',
    tint: 'from-[#ffe7b8] to-[#fff4dc]',
  },
  {
    id: 'move',
    icon: Truck,
    title: 'Move-In / Move-Out',
    text: 'Hand back the keys with confidence or start fresh in a new place. Empty-home cleans built for inspections.',
    calcType: 'move',
    tint: 'from-[#ffd6cc] to-[#ffeee9]',
  },
  {
    id: 'commercial',
    icon: Building2,
    title: 'Commercial',
    text: 'Offices, studios, clinics and shops across the Valley. After-hours options so your team walks into a clean space.',
    calcType: null,
    tint: 'from-[#cfe6ff] to-[#eaf4ff]',
  },
  {
    id: 'recurring',
    icon: CalendarHeart,
    title: 'Recurring Plans',
    text: 'Weekly, bi-weekly or monthly visits with the same friendly routine — and savings of up to 15% every clean.',
    tag: 'Save up to 15%',
    calcType: 'regular',
    frequency: 'weekly',
    tint: 'from-[#e3dcff] to-[#f3efff]',
  },
]

export const ROOMS = [
  {
    id: 'kitchen',
    label: 'Kitchen',
    icon: ChefHat,
    blurb: 'The heart of the home, wiped, polished and smelling fresh.',
    tasks: [
      'Wipe and sanitize countertops & backsplash',
      'Clean stovetop, knobs and range hood exterior',
      'Shine sink, faucet and fixtures',
      'Wipe cabinet fronts and handles',
      'Clean microwave inside & out',
      'Wipe small appliance exteriors',
      'Empty bins and replace liners',
      'Vacuum and mop floors',
    ],
  },
  {
    id: 'bathrooms',
    label: 'Bathrooms',
    icon: Bath,
    blurb: 'Sparkling surfaces and that just-cleaned spa feeling.',
    tasks: [
      'Scrub and disinfect toilet, inside and out',
      'Clean tub, shower walls and glass',
      'Polish mirrors, taps and chrome',
      'Clean and sanitize sink and vanity',
      'Wipe cabinet fronts and light switches',
      'Fold towels neatly',
      'Empty bins and replace liners',
      'Vacuum and mop floors',
    ],
  },
  {
    id: 'bedrooms',
    label: 'Bedrooms',
    icon: BedDouble,
    blurb: 'Calm, dust-free rooms made for a really good sleep.',
    tasks: [
      'Make beds (linen change on request)',
      'Dust surfaces, shelves and decor',
      'Dust lamps, headboards and window sills',
      'Wipe mirrors and glass',
      'Wipe door handles and light switches',
      'Tidy and straighten visible items',
      'Empty bins',
      'Vacuum carpets and mop hard floors',
    ],
  },
  {
    id: 'living',
    label: 'Living Areas',
    icon: Sofa,
    blurb: 'Cosy spaces, ready for movie nights and morning coffee.',
    tasks: [
      'Dust furniture, shelves and electronics',
      'Vacuum sofas and fluff cushions',
      'Wipe coffee and side tables',
      'Clean glass tables and mirrors',
      'Dust baseboards and window sills',
      'Wipe door handles and light switches',
      'Tidy entryway and stairs',
      'Vacuum and mop all floors',
    ],
  },
]

export const STEPS = [
  {
    title: 'Get your price',
    text: 'Tell the calculator about your home and see an instant estimate — no phone tag, no waiting for a call-back.',
  },
  {
    title: 'We confirm',
    text: 'Send your booking request. We confirm a few details, lock in your date and answer any questions.',
  },
  {
    title: 'We clean',
    text: 'Our team arrives with supplies in hand. You come home to fresh, sparkling rooms — and your evening back.',
  },
]

export const REVIEWS = [
  {
    quote:
      'I came home after a long shift and the whole house smelled like fresh linen. The bathrooms honestly looked better than the day we moved in.',
    name: 'Karen L.',
    town: 'Courtenay',
  },
  {
    quote:
      'Our move-out clean was booked in minutes and the place was spotless for the walkthrough. Such a relief during a stressful week.',
    name: 'Mike D.',
    town: 'Comox',
  },
  {
    quote:
      'We switched to bi-weekly cleans and it has given us our weekends back. Friendly, careful and always on time.',
    name: 'Priya S.',
    town: 'Cumberland',
  },
]

export const FAQS = [
  {
    q: 'Do I need to provide cleaning supplies?',
    a: "Nope. We bring all the supplies and equipment we need, from microfibre cloths to vacuums. If you'd like us to use a specific product — say, a fragrance-free or eco option — just mention it in your booking notes.",
  },
  {
    q: 'Is it okay if I have pets?',
    a: "Absolutely — we love meeting furry family members. Let us know about any pets when you book so we can plan around them, and mention if there's a room they should stay in or a door that needs to stay closed.",
  },
  {
    q: 'How does scheduling work?',
    a: "Use the calculator to get your estimate, then send a booking request with your preferred date. We'll confirm the time with you and, for recurring plans, keep you on a regular weekly, bi-weekly or monthly slot.",
  },
  {
    q: 'Which areas do you serve?',
    a: 'We clean homes and businesses throughout the Comox Valley, including Courtenay, Comox and Cumberland. If you are just outside those towns, send a request anyway and we will let you know.',
  },
  {
    q: "What if I'm not happy with my clean?",
    a: "Your satisfaction is guaranteed. If something wasn't done to your standard, let us know shortly after your clean and we'll come back to make it right — no awkward conversations required.",
  },
]

export const BOOKING_SERVICES = [
  'Regular House Cleaning',
  'Deep Cleaning',
  'Move-In/Move-Out',
  'Commercial',
  'Recurring Plans',
]
