'use client'

import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState } from 'react'
import {
  Ear,
  Compass,
  Rocket,
  Heart,
  Eye,
  Shield,
  Layers,
  RefreshCw,
  Zap,
  Building,
  Globe,
  Landmark,
  Handshake,
} from 'lucide-react'

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
}

const methodologySteps = [
  {
    number: 1,
    title: 'نسمع فكرتك أولاً',
    icon: Ear,
    description:
      'نبدأ بفهم نشاطك، أهدافك، والتحديات التي تواجهها حتى نبني الحل على احتياجك الحقيقي — لا على افتراضات عامة.',
  },
  {
    number: 2,
    title: 'نحدد طريقك ثانياً',
    icon: Compass,
    description:
      'نحلل وضعك ونحدد لك المسار الأنسب، من نوع الكيان القانوني إلى الخدمات والخطوات التي يحتاجها مشروعك في مرحلته الحالية.',
  },
  {
    number: 3,
    title: 'ننفّذ معك ثالثاً',
    icon: Rocket,
    description:
      'بعد وضوح الخطة، نبدأ بتنفيذ الإجراءات والخدمات المطلوبة بالتنسيق مع الجهات والشركاء المختصين.',
  },
  {
    number: 4,
    title: 'نرافقك دائماً',
    icon: Heart,
    description:
      'لا تنتهي علاقتنا عند التنفيذ — نبقى معك للمتابعة، التوجيه، ودعم نمو مشروعك في كل مرحلة.',
  },
]

const investmentTypes = [
  { label: 'الشركات السعودية المحلية', icon: Building },
  { label: 'الشركات الخليجية', icon: Landmark },
  { label: 'الشركات الأجنبية', icon: Globe },
  { label: 'الشراكات الدولية والمختلطة', icon: Handshake },
]

const coreValues = [
  {
    title: 'الوضوح',
    description:
      'الوضوح — نبدأ بالحقائق، ونبني القرار على معرفة واضحة لا على توقعات غير دقيقة.',
    icon: Eye,
    large: true,
  },
  {
    title: 'الموثوقية',
    description:
      'الموثوقية — نختار شركاءنا بعناية، ونلتزم بمعايير مهنية تضمن جودة الخدمة.',
    icon: Shield,
    large: true,
  },
  {
    title: 'الشمولية',
    description:
      'الشمولية — نوفر لك منظومة متكاملة تغطي احتياج مشروعك من البداية إلى التشغيل.',
    icon: Layers,
    large: false,
  },
  {
    title: 'المتابعة',
    description:
      'المتابعة — لا نكتفي ببدء الإجراء، بل نتابع تفاصيله حتى الوصول للنتيجة.',
    icon: RefreshCw,
    large: false,
  },
  {
    title: 'الكفاءة',
    description:
      'الكفاءة — ننجز بذكاء، ونختصر عليك الوقت والتكلفة وتشتت التعامل مع عدة أطراف.',
    icon: Zap,
    large: false,
  },
]

function MethodologyCard({
  step,
  isOpen,
  onToggle,
  index,
  isInView,
}: {
  step: (typeof methodologySteps)[0]
  isOpen: boolean
  onToggle: () => void
  index: number
  isInView: boolean
}) {
  const Icon = step.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.12, ease: 'easeOut' }}
      className={`rounded-[24px] glass-card transition-all duration-300 overflow-hidden cursor-pointer ${
        isOpen ? 'gradient-border' : 'hover:border-osb-cyan/20'
      }`}
      onClick={onToggle}
    >
      <div className="p-5 md:p-6">
        <div className="flex items-center gap-4">
          {/* Step number */}
          <div
            className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${
              isOpen
                ? 'bg-gradient-to-bl from-osb-royal to-osb-cyan text-white shadow-md shadow-osb-cyan/20'
                : 'bg-osb-cyan/10 text-osb-cyan'
            }`}
          >
            {step.number}
          </div>

          {/* Icon */}
          <div
            className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
              isOpen
                ? 'bg-osb-cyan/15'
                : 'bg-osb-cyan/5'
            }`}
          >
            <Icon
              className={`w-5 h-5 transition-colors duration-300 ${
                isOpen ? 'text-osb-cyan' : 'text-osb-cyan/60'
              }`}
            />
          </div>

          {/* Title */}
          <h3 className="font-bold text-osb-navy text-sm md:text-base flex-1">
            {step.title}
          </h3>

          {/* Expand indicator */}
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className="flex-shrink-0"
          >
            <svg
              className="w-5 h-5 text-osb-cyan/50"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </motion.div>
        </div>

        {/* Expandable content */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <p className="mt-4 pr-0 md:pr-14 text-osb-navy/70 leading-relaxed text-sm md:text-base">
                {step.description}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default function AboutSection() {
  const [openStep, setOpenStep] = useState<number | null>(0)
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true, margin: '-50px' })
  const storyRef = useRef(null)
  const storyInView = useInView(storyRef, { once: true, margin: '-50px' })
  const investRef = useRef(null)
  const investInView = useInView(investRef, { once: true, margin: '-50px' })
  const methodRef = useRef(null)
  const methodInView = useInView(methodRef, { once: true, margin: '-50px' })
  const valuesRef = useRef(null)
  const valuesInView = useInView(valuesRef, { once: true, margin: '-50px' })

  return (
    <section id="about" className="relative py-20 md:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-osb-neutral to-background pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center mb-14 md:mb-20"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-osb-navy inline-block">
            من نحن
          </h2>
          {/* Gradient underline */}
          <div className="mt-3 mx-auto w-24 h-1.5 rounded-full bg-gradient-to-l from-osb-royal to-osb-cyan" />
        </motion.div>

        {/* Story Section */}
        <motion.div
          ref={storyRef}
          initial={{ opacity: 0, y: 30 }}
          animate={storyInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
          className="mb-12 md:mb-16"
        >
          <div className="rounded-[32px] bg-white/80 backdrop-blur-sm border border-osb-cyan/10 p-8 md:p-12 shadow-lg shadow-osb-cyan/5">
            <p className="text-osb-navy/80 leading-loose md:leading-loose text-base md:text-lg font-medium">
              <span className="gradient-text font-bold">OSB — One Stop Business</span>{' '}
              وُلدت من ملاحظة واحدة: OSB شركة سعودية متخصصة في تقديم حلول الأعمال
              المتكاملة داخل المملكة العربية السعودية، نساعد رواد الأعمال
              والمستثمرين والشركات الناشئة على بناء أعمالهم بطريقة صحيحة ومدروسة
              من البداية وحتى التشغيل والتوسع. أسسنا OSB لتكون المحطة الأولى لكل
              صاحب فكرة أو مشروع في المملكة العربية السعودية انطلقت OSB من فهم
              حقيقي للتحديات التي تواجه أصحاب المشاريع في السوق السعودي، حيث يبدأ
              الكثير من رواد الأعمال بالتنفيذ قبل التخطيط الصحيح، مما يؤدي إلى
              قرارات مكلفة وتشتت بين الجهات والخدمات المختلفة.
            </p>
          </div>
        </motion.div>

        {/* Investment Scope Card */}
        <motion.div
          ref={investRef}
          initial={{ opacity: 0, y: 30 }}
          animate={investInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
          className="mb-12 md:mb-16"
        >
          <div className="rounded-[24px] glass-card gradient-border p-8 md:p-10">
            <p className="text-osb-navy/80 leading-relaxed text-base md:text-lg font-medium mb-6">
              نتعامل مع مختلف أنواع الشركات والاستثمارات، بما يشمل الشركات
              السعودية المحلية، والشركات الخليجية، والشركات الأجنبية، إضافةً إلى
              الشركات المختلطة والشراكات الدولية.
            </p>
            <div className="flex flex-wrap gap-3 md:gap-4">
              {investmentTypes.map((type, i) => {
                const Icon = type.icon
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={investInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{
                      duration: 0.4,
                      delay: 0.3 + i * 0.1,
                      ease: 'easeOut',
                    }}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-l from-osb-royal/5 to-osb-cyan/5 border border-osb-cyan/15"
                  >
                    <Icon className="w-4 h-4 text-osb-cyan" />
                    <span className="text-xs md:text-sm font-semibold text-osb-navy/70">
                      {type.label}
                    </span>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </motion.div>

        {/* Methodology Framework */}
        <motion.div
          ref={methodRef}
          className="mb-12 md:mb-16"
        >
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={methodInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-xl md:text-2xl font-extrabold text-osb-navy text-center mb-8 md:mb-10"
          >
            منهجيّتنا في{' '}
            <span className="gradient-text">أربع خطوات</span>
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
            {methodologySteps.map((step, index) => (
              <MethodologyCard
                key={step.number}
                step={step}
                index={index}
                isOpen={openStep === index}
                onToggle={() =>
                  setOpenStep(openStep === index ? null : index)
                }
                isInView={methodInView}
              />
            ))}
          </div>
        </motion.div>

        {/* Core Values — Bento Grid */}
        <motion.div ref={valuesRef}>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-xl md:text-2xl font-extrabold text-osb-navy text-center mb-8 md:mb-10"
          >
            قيمنا <span className="gradient-text">الأساسية</span>
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {/* First 2 large cards */}
            {coreValues.slice(0, 2).map((value, i) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.1,
                    ease: 'easeOut',
                  }}
                  className="group rounded-[24px] glass-card gradient-border p-6 md:p-8 transition-all duration-300 hover:shadow-lg hover:shadow-osb-cyan/5"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-bl from-osb-royal/10 to-osb-cyan/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-osb-cyan" />
                  </div>
                  <h4 className="font-bold text-osb-navy text-lg mb-2">
                    {value.title}
                  </h4>
                  <p className="text-osb-navy/60 leading-relaxed text-sm md:text-base">
                    {value.description}
                  </p>
                </motion.div>
              )
            })}

            {/* Last 3 cards — span 3 cols on lg */}
            {coreValues.slice(2).map((value, i) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.5,
                    delay: 0.2 + i * 0.1,
                    ease: 'easeOut',
                  }}
                  className="group rounded-[24px] glass-card gradient-border p-6 transition-all duration-300 hover:shadow-lg hover:shadow-osb-cyan/5"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-bl from-osb-royal/10 to-osb-cyan/10 flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5 text-osb-cyan" />
                  </div>
                  <h4 className="font-bold text-osb-navy text-base mb-1.5">
                    {value.title}
                  </h4>
                  <p className="text-osb-navy/60 leading-relaxed text-sm">
                    {value.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
