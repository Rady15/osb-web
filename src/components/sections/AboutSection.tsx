'use client'

import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import {
  Eye,
  Shield,
  Layers,
  RefreshCw,
  Zap,
  Building,
  Globe,
  Landmark,
  Handshake,
  type LucideIcon,
} from 'lucide-react'

const investmentTypes = [
  { label: 'الشركات السعودية المحلية', icon: Building },
  { label: 'الشركات الخليجية', icon: Landmark },
  { label: 'الشركات الأجنبية', icon: Globe },
  { label: 'الشراكات الدولية والمختلطة', icon: Handshake },
]

const coreValues = [
  {
    title: 'الوضوح',
    description: 'نبدأ بالحقائق، ونبني القرار على معرفة واضحة لا على توقعات غير دقيقة.',
    icon: Eye,
  },
  {
    title: 'الموثوقية',
    description: 'نختار شركاءنا بعناية، ونلتزم بمعايير مهنية تضمن جودة الخدمة.',
    icon: Shield,
  },
  {
    title: 'الشمولية',
    description: 'نوفر لك منظومة متكاملة تغطي احتياج مشروعك من البداية إلى التشغيل.',
    icon: Layers,
  },
  {
    title: 'المتابعة',
    description: 'لا نكتفي ببدء الإجراء، بل نتابع تفاصيله حتى الوصول للنتيجة.',
    icon: RefreshCw,
  },
  {
    title: 'الكفاءة',
    description: 'ننجز بذكاء، ونختصر عليك الوقت والتكلفة وتشتت التعامل مع عدة أطراف.',
    icon: Zap,
  },
]

/* ============ PARALLAX VALUE CARD ============ */
function ValueCard({
  value,
  index,
  isInView,
  isLarge,
}: {
  value: (typeof coreValues)[0]
  index: number
  isInView: boolean
  isLarge: boolean
}) {
  const Icon = value.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative"
    >
      <div
        className={`rounded-[24px] backdrop-blur-md border border-white/15 bg-white/10 transition-all duration-400 hover:bg-white/15 hover:border-white/25 hover:shadow-xl hover:shadow-osb-cyan/10 hover:-translate-y-1 ${
          isLarge ? 'p-6 md:p-8' : 'p-6'
        }`}
      >
        {/* Glow effect on hover */}
        <div className="absolute inset-0 rounded-[24px] bg-gradient-to-br from-osb-cyan/5 to-osb-royal/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="relative">
          <div
            className={`rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20 group-hover:bg-osb-cyan/20 transition-colors duration-300 ${
              isLarge
                ? 'w-14 h-14 mb-5'
                : 'w-12 h-12 mb-4'
            }`}
          >
            <Icon className={`text-osb-cyan ${isLarge ? 'w-7 h-7' : 'w-6 h-6'}`} />
          </div>
          <h4
            className={`font-bold text-white mb-2 ${
              isLarge ? 'text-lg md:text-xl' : 'text-base md:text-lg'
            }`}
          >
            {value.title}
          </h4>
          <p
            className={`text-white/60 leading-relaxed ${
              isLarge ? 'text-sm md:text-base' : 'text-sm'
            }`}
          >
            {value.description}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

/* ============ MAIN COMPONENT ============ */
export default function AboutSection() {
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true, margin: '-50px' })
  const storyRef = useRef(null)
  const storyInView = useInView(storyRef, { once: true, margin: '-50px' })
  const investRef = useRef(null)
  const investInView = useInView(investRef, { once: true, margin: '-50px' })
  const valuesRef = useRef(null)
  const valuesInView = useInView(valuesRef, { once: true, margin: '-50px' })

  // Parallax scroll tracking for core values section
  const parallaxRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: parallaxRef,
    offset: ['start end', 'end start'],
  })
  // Background moves slower than content → parallax effect
  const bgY = useTransform(scrollYProgress, [0, 1], ['-15%', '15%'])

  return (
    <section id="about" className="relative overflow-hidden">
      {/* ===== ABOUT TOP SECTION ===== */}
      <div className="relative py-20 md:py-28">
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
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-osb-navy inline-flex items-center gap-3">
              <img src="/icon.png" alt="" className="w-8 h-8 md:w-10 md:h-10 shrink-0" />
              من نحن
            </h2>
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-center">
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
              <div className="relative">
                <img
                  src="/about.png"
                  alt="OSB - من نحن"
                  className="w-full h-auto rounded-[32px] shadow-lg shadow-osb-cyan/10"
                />
              </div>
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
        </div>
      </div>

      {/* ===== METHODOLOGY FRAMEWORK ===== */}
      <div className="relative py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.img
            src="/منهجيتنا.png"
            alt="منهجيتنا"
            className="w-full h-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* ===== CORE VALUES — PARALLAX SECTION ===== */}
      <div ref={parallaxRef} className="relative overflow-hidden">
        {/* Parallax background image — moves at a different rate than content */}
        <motion.div
          className="absolute inset-0 w-full h-[130%] -top-[15%] bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/core-values-bg.jpg')",
            y: bgY,
          }}
          aria-hidden="true"
        />

        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-osb-navy/88 via-osb-navy/82 to-osb-navy/90 pointer-events-none" />
        {/* Subtle gradient accent */}
        <div className="absolute inset-0 bg-gradient-to-r from-osb-royal/25 via-transparent to-osb-cyan/15 pointer-events-none" />

        {/* Content that scrolls over the parallax background */}
        <div ref={valuesRef} className="relative z-10 py-20 md:py-28 lg:py-36">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            {/* Section Title */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={valuesInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="text-center mb-14 md:mb-20"
            >
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold leading-tight text-white inline-flex items-center gap-3">
                <img src="/icon.png" alt="" className="w-8 h-8 md:w-10 md:h-10 shrink-0 brightness-0 invert" />
                قيمنا <span className="text-osb-cyan">الأساسية</span>
              </h2>
              <div className="mt-4 mx-auto w-24 h-1.5 rounded-full bg-gradient-to-l from-osb-royal to-osb-cyan" />
              <p className="mt-6 text-white/60 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
                القيم التي نؤمن بها هي الأساس الذي نبني عليه كل خدمة وكل قرار
              </p>
            </motion.div>

            {/* Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {coreValues.map((value, i) => (
                <ValueCard
                  key={value.title}
                  value={value}
                  index={i}
                  isInView={valuesInView}
                  isLarge={i < 2}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
