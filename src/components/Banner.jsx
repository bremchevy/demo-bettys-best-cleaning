import Sparkle from './Sparkle'

export default function Banner() {
  return (
    <div className="relative z-50 bg-teal-900 px-4 py-2 text-center text-[11px] font-medium leading-snug text-mint-200 sm:text-xs">
      <span className="inline-flex items-center gap-2">
        <Sparkle className="h-3 w-3 shrink-0 text-mint" />
        <span>
          <strong className="font-semibold tracking-wide text-white">CONCEPT PREVIEW</strong> — free demo built for Betty&rsquo;s Best
          Cleaning Services. Not the official site.
        </span>
      </span>
    </div>
  )
}
