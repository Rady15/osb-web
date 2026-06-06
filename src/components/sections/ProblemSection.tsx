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

interface Problem {
  number: number
  text: string
  icon: LucideIcon
  bg: string
  iconBg: string
  iconColor: string
  numberColor: string
  dividerColor: string
  accentFrom: string
  accentTo: string
}

const problems: Problem[] = [
  {
    number: 1,
    text: 'قبل أن تبدأ… هل تدرك حقًا ما الذي يحتاج إليه مشروعك؟',
    icon: HelpCircle,
    bg: '#06182C',
    iconBg: 'rgba(42,157,255,0.15)',
    iconColor: '#2A9DFF',
    numberColor: 'rgba(42,157,255,0.15)',
    dividerColor: 'rgba(42,157,255,0.25)',
    accentFrom: '#2A9DFF',
    accentTo: '#59B2FF',
  },
  {
    number: 2,
    text: 'لديك فكرة مشروع، لكنك لا تعرف من أين تبدأ؟',
    icon: MapPin,
    bg: '#1E65B5',
    iconBg: 'rgba(255,255,255,0.18)',
    iconColor: '#FFFFFF',
    numberColor: 'rgba(255,255,255,0.22)',
    dividerColor: 'rgba(255,255,255,0.25)',
    accentFrom: '#59B2FF',
    accentTo: '#2A9DFF',
  },
  {
    number: 3,
    text: 'أسست شركة، لكنك تشعر بأن البنية الأساسية ما تزال ضعيفة؟',
    icon: Building2,
    bg: '#06182C',
    iconBg: 'rgba(42,157,255,0.15)',
    iconColor: '#2A9DFF',
    numberColor: 'rgba(42,157,255,0.15)',
    dividerColor: 'rgba(42,157,255,0.25)',
    accentFrom: '#2A9DFF',
    accentTo: '#59B2FF',
  },
  {
    number: 4,
    text: 'تعاملت مع جهات متعددة، فتشتتت عليك المهام بدل أن تكون جميعها في مكان واحد؟',
    icon: Shuffle,
    bg: '#1E65B5',
    iconBg: 'rgba(255,255,255,0.18)',
    iconColor: '#FFFFFF',
    numberColor: 'rgba(255,255,255,0.22)',
    dividerColor: 'rgba(255,255,255,0.25)',
    accentFrom: '#59B2FF',
    accentTo: '#2A9DFF',
  },
  {
    number: 5,
    text: 'لا تعرف أي نوع من الكيانات القانونية يناسب طبيعة نشاطك؟',
    icon: Scale,
    bg: '#06182C',
    iconBg: 'rgba(42,157,255,0.15)',
    iconColor: '#2A9DFF',
    numberColor: 'rgba(42,157,255,0.15)',
    dividerColor: 'rgba(42,157,255,0.25)',
    accentFrom: '#2A9DFF',
    accentTo: '#59B2FF',
  },
  {
    number: 6,
    text: 'أنفقت وقتًا وأموالًا على خطوات كان بالإمكان تجنبها؟',
    icon: Wallet,
    bg: '#1E65B5',
    iconBg: 'rgba(255,255,255,0.18)',
    iconColor: '#FFFFFF',
    numberColor: 'rgba(255,255,255,0.22)',
    dividerColor: 'rgba(255,255,255,0.25)',
    accentFrom: '#59B2FF',
    accentTo: '#2A9DFF',
  },
]

function ProblemCard({ problem, index }: { problem: Problem; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const Icon = problem.icon
  const isDark = problem.bg === '#06182C'

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 40 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
      whileHover={{ x: -6 }}
      className="group relative rounded-2xl p-5 md:p-6 flex items-center gap-4 md:gap-6 shadow-md hover:shadow-2xl transition-shadow duration-300 overflow-hidden"
      style={{ backgroundColor: problem.bg }}
    >
      {/* Number */}
      <div
        className="shrink-0 font-black text-5xl md:text-6xl select-none leading-none w-16 md:w-20 text-center"
        style={{ color: problem.numberColor }}
      >
        {String(problem.number).padStart(2, '0')}
      </div>

      {/* Divider line */}
      <div
        className="w-px h-14 md:h-16 shrink-0"
        style={{ backgroundColor: problem.dividerColor }}
      />

      {/* Icon */}
      <div
        className="shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center"
        style={{ backgroundColor: problem.iconBg }}
      >
        <Icon
          className="w-6 h-6 md:w-7 md:h-7"
          style={{ color: problem.iconColor }}
        />
      </div>

      {/* Text */}
      <p className="flex-1 text-white font-semibold text-sm md:text-base leading-relaxed">
        {problem.text}
      </p>

      {/* Accent on right edge */}
      <div
        className={`absolute right-0 top-0 bottom-0 w-1 transition-opacity duration-300 ${
          isDark ? 'opacity-60 group-hover:opacity-100' : 'opacity-50 group-hover:opacity-90'
        }`}
        style={{
          background: `linear-gradient(to bottom, ${problem.accentFrom}, ${problem.accentTo})`,
        }}
      />
    </motion.div>
  )
}

export default function ProblemSection() {
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true, margin: '-50px' })

  return (
    <section className="relative py-20 md:py-28 overflow-hidden bg-white">
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold leading-tight text-osb-navy inline-flex items-center gap-3">
            <img src="/icon.png" alt="" className="w-8 h-8 md:w-10 md:h-10 shrink-0" />
            هل واجهت هذه التحديات ولم تتمكن من اتخاذ{' '}
            <span className="gradient-text">القرار المناسب</span>؟
          </h2>
          <div className="mt-4 mx-auto w-24 h-1.5 rounded-full bg-gradient-to-l from-osb-royal to-osb-cyan" />
        </motion.div>

        <div className="flex flex-col gap-4 md:gap-5">
          {problems.map((problem, index) => (
            <ProblemCard key={problem.number} problem={problem} index={index} />
          ))}
        </div>

        <div className="mt-10 md:mt-14 text-center">
          <div className="relative inline-block px-8 py-4 rounded-2xl bg-gradient-to-l from-osb-royal/5 to-osb-cyan/5 border border-osb-cyan/10 backdrop-blur-sm">
            <div className="absolute inset-0 blur-2xl bg-osb-cyan/10 rounded-2xl" />
            <p className="relative text-lg md:text-xl lg:text-2xl font-extrabold gradient-text">
              الجواب هذا بالضبط سبب وجود OSB.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
