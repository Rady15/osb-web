'use client'

import { Star } from 'lucide-react'

const phrases = [
  'نشخّص قبل أن ننفّذ',
  'خدمات متكاملة لنشاطك التجاري',
  'شركاء معتمدون ومرخّصون',
]

function MarqueeItem({ phrase, showSeparator = true }: { phrase: string; showSeparator?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3 shrink-0 px-4">
      <span className="text-sm md:text-base font-medium text-white/80 whitespace-nowrap">
        {phrase}
      </span>
      {showSeparator && (
        <Star className="w-3 h-3 text-osb-cyan shrink-0 fill-osb-cyan/50" />
      )}
    </span>
  )
}

export default function TrustBar() {
  // Duplicate items for seamless infinite scroll
  const items = [...phrases, ...phrases]

  return (
    <section className="relative overflow-hidden bg-gradient-to-l from-osb-navy via-[#0A2340] to-osb-navy py-3 md:py-4">
      {/* Subtle top/bottom border glow */}
      <div className="absolute top-0 right-0 left-0 h-[1px] bg-gradient-to-l from-transparent via-osb-cyan/20 to-transparent" />
      <div className="absolute bottom-0 right-0 left-0 h-[1px] bg-gradient-to-l from-transparent via-osb-cyan/20 to-transparent" />

      {/* Marquee container */}
      <div className="relative flex overflow-hidden">
        {/* First set */}
        <div className="animate-marquee flex shrink-0 items-center">
          {items.map((phrase, i) => (
            <MarqueeItem
              key={`a-${i}`}
              phrase={phrase}
              showSeparator={i < items.length - 1}
            />
          ))}
        </div>
        {/* Second set for seamless loop */}
        <div className="animate-marquee flex shrink-0 items-center" aria-hidden>
          {items.map((phrase, i) => (
            <MarqueeItem
              key={`b-${i}`}
              phrase={phrase}
              showSeparator={i < items.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
