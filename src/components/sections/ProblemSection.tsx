'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  HelpCircle,
  MapPin,
  Building2,
  Shuffle,
  Scale,
  Wallet,
  type LucideIcon,
} from 'lucide-react'

interface Challenge {
  number: number
  text: string
  icon: LucideIcon
}

const challenges: Challenge[] = [
  {
    number: 1,
    text: 'قبل أن تبدأ… هل تدرك حقًا ما الذي يحتاج إليه مشروعك؟',
    icon: HelpCircle,
  },
  {
    number: 2,
    text: 'لديك فكرة مشروع، لكنك لا تعرف من أين تبدأ؟',
    icon: MapPin,
  },
  {
    number: 3,
    text: 'أسست شركة، لكنك تشعر بأن البنية الأساسية ما تزال ضعيفة؟',
    icon: Building2,
  },
  {
    number: 4,
    text: 'تعاملت مع جهات متعددة، فتشتتت عليك المهام بدل أن تكون جميعها في مكان واحد؟',
    icon: Shuffle,
  },
  {
    number: 5,
    text: 'لا تعرف أي نوع من الكيانات القانونية يناسب طبيعة نشاطك؟',
    icon: Scale,
  },
  {
    number: 6,
    text: 'أنفقت وقتًا وأموالًا على خطوات كان بالإمكان تجنبها؟',
    icon: Wallet,
  },
]

/* Alternating colors: dark royal → light cyan */
const cardColors = [
  { bg: '#1E65B5', shadow: 'rgba(30,101,181,0.3)' },   // Royal Blue
  { bg: '#2A9DFF', shadow: 'rgba(42,157,255,0.3)' },    // Electric Cyan
  { bg: '#1E65B5', shadow: 'rgba(30,101,181,0.3)' },    // Royal Blue
  { bg: '#2A9DFF', shadow: 'rgba(42,157,255,0.3)' },    // Electric Cyan
  { bg: '#1E65B5', shadow: 'rgba(30,101,181,0.3)' },    // Royal Blue
  { bg: '#2A9DFF', shadow: 'rgba(42,157,255,0.3)' },    // Electric Cyan
]

function ArrowCard({
  challenge,
  index,
  isInView,
}: {
  challenge: Challenge
  index: number
  isInView: boolean
}) {
  const Icon = challenge.icon
  const color = cardColors[index]
  const isEven = index % 2 === 1

  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? 60 : -60, scale: 0.95 }}
      animate={
        isInView
          ? { opacity: 1, x: 0, scale: 1 }
          : { opacity: 0, x: isEven ? 60 : -60, scale: 0.95 }
      }
      transition={{
        duration: 0.6,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative"
    >
      {/* Main arrow card */}
      <div
        className="relative flex items-center gap-3 sm:gap-4 md:gap-5 rounded-l-[16px] md:rounded-l-[20px] overflow-hidden transition-all duration-300 group-hover:scale-[1.02] group-hover:shadow-xl"
        style={{
          background: color.bg,
          boxShadow: `0 4px 20px ${color.shadow}`,
        }}
      >
        {/* Arrow tail on the left (RTL: this is the right visual side) */}
        {/* The arrow pointer extends from the right side in RTL */}
        <div className="flex items-center gap-3 sm:gap-4 md:gap-5 px-4 sm:px-5 md:px-7 py-4 md:py-5 w-full">
          {/* Icon circle */}
          <div className="shrink-0 w-11 h-11 md:w-14 md:h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/25">
            <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
          </div>

          {/* Text content */}
          <p className="flex-1 text-white text-sm md:text-base lg:text-lg font-medium leading-relaxed">
            {challenge.text}
          </p>

          {/* Number badge */}
          <div className="shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/25">
            <span className="text-white font-bold text-sm md:text-base">
              {String(challenge.number).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* Arrow pointer (CSS triangle) on the right side (RTL visual left) */}
        <div
          className="absolute top-0 left-0 -translate-x-full h-full flex items-center"
          style={{ color: color.bg }}
        >
          <svg
            width="30"
            height="100%"
            viewBox="0 0 30 100"
            preserveAspectRatio="none"
            className="h-full"
          >
            <polygon points="30,0 30,100 0,50" fill="currentColor" />
          </svg>
        </div>
      </div>

      {/* Connecting arrow between cards */}
      {index < challenges.length - 1 && (
        <div className="flex justify-center py-1">
          <motion.div
            initial={{ opacity: 0, scaleY: 0 }}
            animate={isInView ? { opacity: 1, scaleY: 1 } : {}}
            transition={{ duration: 0.4, delay: index * 0.12 + 0.3 }}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" className="text-osb-navy/15">
              <path
                d="M10 0 L20 10 L10 20 L10 12 L0 12 L0 8 L10 8 Z"
                fill="currentColor"
                transform="rotate(90 10 10)"
              />
            </svg>
          </motion.div>
        </div>
      )}
    </motion.div>
  )
}

export default function ProblemSection() {
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true, margin: '-50px' })
  const cardsRef = useRef(null)
  const cardsInView = useInView(cardsRef, { once: true, margin: '-80px' })
  const calloutRef = useRef(null)
  const calloutInView = useInView(calloutRef, { once: true, margin: '-50px' })

  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-osb-neutral to-background pointer-events-none" />

      {/* Decorative circles */}
      <div
        className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full opacity-[0.04] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #2A9DFF 0%, transparent 70%)' }}
      />
      <div
        className="absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full opacity-[0.03] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #1E65B5 0%, transparent 70%)' }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center mb-14 md:mb-20"
        >
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold leading-tight text-osb-navy">
            هل واجهت هذه التحديات ولم تتمكن من اتخاذ{' '}
            <span className="gradient-text">القرار المناسب</span>؟
          </h2>
        </motion.div>

        {/* Arrow Cards */}
        <div ref={cardsRef} className="space-y-0">
          {challenges.map((challenge, index) => (
            <ArrowCard
              key={challenge.number}
              challenge={challenge}
              index={index}
              isInView={cardsInView}
            />
          ))}
        </div>

        {/* Resolution Callout */}
        <motion.div
          ref={calloutRef}
          initial={{ opacity: 0, y: 20 }}
          animate={calloutInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
          className="mt-14 md:mt-20 text-center"
        >
          <div className="inline-block">
            <div className="relative">
              {/* Glow behind text */}
              <div className="absolute inset-0 blur-2xl bg-osb-cyan/20 rounded-full" />
              <p className="relative text-xl md:text-2xl lg:text-3xl font-extrabold gradient-text animate-pulse">
                الجواب هذا بالضبط سبب وجود OSB.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
