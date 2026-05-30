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
} from 'lucide-react'

const challenges = [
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

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: 'easeOut',
    },
  }),
}

function ChallengeCard({
  challenge,
  index,
}: {
  challenge: (typeof challenges)[0]
  index: number
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const Icon = challenge.icon

  return (
    <motion.div
      ref={ref}
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      whileHover={{ y: -8, transition: { duration: 0.3, ease: 'easeOut' } }}
      className="group relative"
    >
      {/* Glow behind card on hover */}
      <div className="absolute inset-0 rounded-[24px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-osb-cyan/10 blur-xl" />

      <div className="relative rounded-[24px] glass-card gradient-border p-6 md:p-8 transition-all duration-300 hover:shadow-lg hover:shadow-osb-cyan/10">
        <div className="flex items-start gap-4">
          {/* Number indicator */}
          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-bl from-osb-royal to-osb-cyan flex items-center justify-center text-white font-bold text-sm shadow-md shadow-osb-cyan/20">
            {challenge.number}
          </div>

          {/* Icon */}
          <div className="flex-shrink-0 mt-0.5">
            <Icon className="w-5 h-5 text-osb-cyan/60 group-hover:text-osb-cyan transition-colors duration-300" />
          </div>

          {/* Text */}
          <p className="text-osb-navy/80 font-medium leading-relaxed text-sm md:text-base">
            {challenge.text}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export default function ProblemSection() {
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true, margin: '-50px' })
  const calloutRef = useRef(null)
  const calloutInView = useInView(calloutRef, { once: true, margin: '-50px' })

  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-osb-cyan/[0.02] to-background pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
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

        {/* Challenge Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {challenges.map((challenge, index) => (
            <ChallengeCard
              key={challenge.number}
              challenge={challenge}
              index={index}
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
          <p className="text-xl md:text-2xl lg:text-3xl font-extrabold gradient-text animate-pulse">
            الجواب هذا بالضبط سبب وجود OSB.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
