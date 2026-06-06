'use client'

import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import {
  Lightbulb,
  BarChart3,
  Building2,
  Scale,
  Calculator,
  Building,
  Megaphone,
  Settings,
  FileCheck,
  MessageCircle,
  Target,
  CheckCircle2,
  HeartHandshake,
  type LucideIcon,
} from 'lucide-react'

interface TimelineStep {
  number: number
  title: string
  description: string
  icon: LucideIcon
}

const timelineSteps: TimelineStep[] = [
  {
    number: 1,
    title: 'فهم الفكرة وتحديد الاتجاه الصحيح',
    description:
      'نبدأ بفهم نشاطك وأهدافك، ثم نحدد الكيان القانوني المناسب، والأنشطة التجارية الصحيحة، والخطوات التي يحتاجها مشروعك من البداية.',
    icon: Lightbulb,
  },
  {
    number: 2,
    title: 'دراسة الجدوى وتحليل المشروع',
    description:
      'ندرس السوق والمنافسين والفرص المتاحة ونقيم جدوى المشروع والتكاليف والتوقعات المالية قبل البدء بالتنفيذ.',
    icon: BarChart3,
  },
  {
    number: 3,
    title: 'تأسيس الشركة والكيان القانوني',
    description:
      'نتولى جميع إجراءات تأسيس الشركة، إصدار السجل التجاري، والتنسيق مع الجهات المختصة حتى يصبح نشاطك جاهزاً للعمل بشكل نظامي.',
    icon: Building2,
  },
  {
    number: 4,
    title: 'الاستشارات القانونية والتنظيمية',
    description:
      'نراجع العقود والالتزامات القانونية، ونضمن توافق نشاطك مع الأنظمة والمتطلبات الرسمية داخل المملكة.',
    icon: Scale,
  },
  {
    number: 5,
    title: 'تجهيز المحاسبة والأنظمة المالية',
    description:
      'نحدد النظام المحاسبي المناسب لنشاطك ونوصلك بمحاسب قانوني معتمد لإدارة الحسابات والضرائب والامتثال المالي.',
    icon: Calculator,
  },
  {
    number: 6,
    title: 'توفير المكتب أو العنوان التجاري',
    description:
      'نساعدك في اختيار عنوان تجاري أو مكتب مجهز يتناسب مع احتياج نشاطك ومرحلته التشغيلية.',
    icon: Building,
  },
  {
    number: 7,
    title: 'بناء الهوية والتسويق',
    description:
      'نطور الهوية التجارية ونبني الاستراتيجية التسويقية المناسبة للوصول إلى جمهورك المستهدف وتعزيز حضورك بالسوق.',
    icon: Megaphone,
  },
  {
    number: 8,
    title: 'الأنظمة الإدارية وأتمتة الأعمال',
    description:
      'ننظم عملياتك الداخلية من خلال أنظمة وأدوات الأتمتة لتسهيل الإدارة ERP و CRM وتحسين كفاءة التشغيل.',
    icon: Settings,
  },
  {
    number: 9,
    title: 'المتابعة الحكومية وإدارة المنصات الرسمية',
    description:
      'نتابع التراخيص والتصاريح والمنصات الحكومية لضمان استمرار نشاطك بشكل نظامي وامتثال دائم للأنظمة.',
    icon: FileCheck,
  },
]

interface ProcessCard {
  icon: LucideIcon
  title: string
  description: string
  color: string
}

const processCards: ProcessCard[] = [
  {
    icon: MessageCircle,
    title: 'استشارة مجانية: نفهمك أولاً',
    description:
      'نبدأ بمكالمة أو اجتماع قصير لفهم فكرتك، وضعك الحالي، والتحديات التي تواجهها، ثم نحلل احتياجك لتحديد المسار الأنسب لمشروعك.',
    color: '#1E65B5',
  },
  {
    icon: Target,
    title: 'التشخيص والتوجيه',
    description:
      'بعد دراسة وضعك، نضع لك تصوراً واضحاً يشمل: الكيان القانوني الأنسب لنشاطك، الخدمات التي تحتاجها فعلياً في كل مرحلة، ترتيب الخطوات الصحيح، التكلفة التقديرية والمدة الزمنية المتوقعة.',
    color: '#2A9DFF',
  },
  {
    icon: CheckCircle2,
    title: 'الموافقة والتنفيذ',
    description:
      'بعد اعتماد الخطة، نبدأ بتنفيذ الإجراءات والتنسيق مع الجهات والشركاء المختصين، مع متابعة مستمرة لضمان جودة التنفيذ حتى اكتمال الخدمة.',
    color: '#59B2FF',
  },
  {
    icon: HeartHandshake,
    title: 'الدعم المستمر',
    description:
      'لا تنتهي علاقتنا عند التسليم، بل نبقى معك للمتابعة والإجابة على استفساراتك، ومساعدتك في أي خطوة جديدة خلال رحلة نمو مشروعك.',
    color: '#1E65B5',
  },
]

function TimelineStepCard({
  step,
  index,
  isActive,
}: {
  step: TimelineStep
  index: number
  isActive: boolean
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const Icon = step.icon
  const isEven = (index + 1) % 2 === 0

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
      className={`
        relative flex items-start gap-4 md:gap-0
        md:w-1/2 md:px-8
        ${
          isEven
            ? 'md:mr-auto md:ml-0 md:text-left'
            : 'md:ml-auto md:mr-0 md:text-right'
        }
      `}
    >
      {/* Mobile: circle + line on the right side */}
      {/* Desktop: circle is in the center via absolute positioning */}

      {/* Content card */}
      <div
        className={`
          flex-1 md:flex-none md:w-full
          rounded-[24px] glass-card p-5
          transition-all duration-500
          ${isActive ? 'glow-effect gradient-border' : ''}
        `}
      >
        {/* Step number + icon row */}
        <div className="flex items-center gap-3 mb-3">
          <div
            className={`
              inline-flex items-center justify-center w-9 h-9 rounded-full text-sm font-bold shrink-0 transition-all duration-500
              ${
                isActive
                  ? 'text-white'
                  : 'bg-osb-navy/5 text-osb-navy/40'
              }
            `}
            style={
              isActive
                ? {
                    background:
                      'linear-gradient(135deg, #1E65B5, #2A9DFF, #59B2FF)',
                    boxShadow:
                      '0 0 20px rgba(42, 157, 255, 0.3), 0 0 40px rgba(42, 157, 255, 0.1)',
                  }
                : {}
            }
          >
            {step.number}
          </div>
          <Icon
            className={`w-5 h-5 transition-colors duration-500 ${
              isActive ? 'text-osb-cyan' : 'text-osb-navy/30'
            }`}
          />
          <h3 className="text-sm md:text-base font-bold text-osb-navy leading-relaxed">
            {step.title}
          </h3>
        </div>

        <p className="text-xs md:text-sm leading-relaxed text-osb-navy/60">
          {step.description}
        </p>
      </div>
    </motion.div>
  )
}

function ProcessCardItem({
  card,
  index,
}: {
  card: ProcessCard
  index: number
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const Icon = card.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: 'easeOut' }}
      className="rounded-[24px] glass-card gradient-border p-6 transition-all duration-500 hover:-translate-y-1 hover:glow-effect"
    >
      <div className="flex items-start gap-4">
        <div
          className="inline-flex items-center justify-center w-12 h-12 rounded-[16px] shrink-0"
          style={{ backgroundColor: `${card.color}15` }}
        >
          <Icon className="w-6 h-6" style={{ color: card.color }} />
        </div>
        <div>
          <h4 className="text-base font-bold text-osb-navy mb-2">
            {card.title}
          </h4>
          <p className="text-sm leading-relaxed text-osb-navy/60">
            {card.description}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export default function CustomerJourney() {
  const sectionRef = useRef<HTMLElement>(null)
  const timelineRef = useRef<HTMLDivElement>(null)
  const [activeSteps, setActiveSteps] = useState<Set<number>>(new Set())

  // Track scroll progress within the section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  // Transform scroll progress to line fill
  const lineProgress = useTransform(scrollYProgress, [0.1, 0.8], [0, 1])

  // Track which steps are active based on scroll
  useEffect(() => {
    const unsubscribe = lineProgress.on('change', (v) => {
      const activeCount = Math.floor(v * 9)
      const newActive = new Set<number>()
      for (let i = 1; i <= activeCount; i++) {
        newActive.add(i)
      }
      setActiveSteps(newActive)
    })
    return () => unsubscribe()
  }, [lineProgress])

  // Each step's inView detection for individual animations
  const stepRefs = useRef<(HTMLDivElement | null)[]>([])
  const [stepsInView, setStepsInView] = useState<Set<number>>(new Set())

  useEffect(() => {
    const observers: IntersectionObserver[] = []

    stepRefs.current.forEach((ref, index) => {
      if (!ref) return
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setStepsInView((prev) => new Set(prev).add(index + 1))
          }
        },
        { margin: '-20% 0px', threshold: 0.1 }
      )
      observer.observe(ref)
      observers.push(observer)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  // Merge both active states
  const isActiveStep = (num: number) =>
    activeSteps.has(num) || stepsInView.has(num)

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative py-20 md:py-28 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full opacity-[0.02]"
          style={{
            background: 'radial-gradient(circle, #1E65B5 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute top-1/3 left-0 w-[400px] h-[400px] rounded-full opacity-[0.03]"
          style={{
            background: 'radial-gradient(circle, #2A9DFF 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold gradient-text mb-4 inline-flex items-center gap-3">
            <img src="/icon.png" alt="" className="w-8 h-8 md:w-10 md:h-10 shrink-0" />
            رحلتك معنا
          </h2>
        </motion.div>

        {/* Timeline Container */}
        <div ref={timelineRef} className="relative">
          {/* Desktop: Center vertical line (SVG) */}
          <div className="hidden md:block absolute inset-0 pointer-events-none">
            <svg
              className="absolute top-0 left-1/2 -translate-x-1/2 h-full w-4"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="timelineGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1E65B5" />
                  <stop offset="50%" stopColor="#2A9DFF" />
                  <stop offset="100%" stopColor="#59B2FF" />
                </linearGradient>
              </defs>
              {/* Background line */}
              <line
                x1="2"
                y1="0"
                x2="2"
                y2="100%"
                stroke="#E2E8F0"
                strokeWidth="3"
                strokeLinecap="round"
              />
              {/* Animated gradient line */}
              <motion.line
                x1="2"
                y1="0"
                x2="2"
                y2="100%"
                stroke="url(#timelineGradient)"
                strokeWidth="3"
                strokeLinecap="round"
                style={{
                  pathLength: lineProgress,
                }}
              />
            </svg>
          </div>

          {/* Mobile: Right-side vertical line */}
          <div className="md:hidden absolute top-0 bottom-0 right-[18px] pointer-events-none">
            <svg
              className="h-full w-4"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="timelineGradientMobile" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1E65B5" />
                  <stop offset="50%" stopColor="#2A9DFF" />
                  <stop offset="100%" stopColor="#59B2FF" />
                </linearGradient>
              </defs>
              <line
                x1="2"
                y1="0"
                x2="2"
                y2="100%"
                stroke="#E2E8F0"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <motion.line
                x1="2"
                y1="0"
                x2="2"
                y2="100%"
                stroke="url(#timelineGradientMobile)"
                strokeWidth="3"
                strokeLinecap="round"
                style={{
                  pathLength: lineProgress,
                }}
              />
            </svg>
          </div>

          {/* Timeline Steps */}
          <div className="relative space-y-8 md:space-y-0">
            {timelineSteps.map((step, index) => {
              const isEven = (index + 1) % 2 === 0
              const Icon = step.icon
              const isActive = isActiveStep(step.number)

              return (
                <div
                  key={step.number}
                  ref={(el) => {
                    stepRefs.current[index] = el
                  }}
                  className="relative"
                >
                  {/* Desktop layout: alternating */}
                  <div className="hidden md:grid md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-8 md:py-6">
                    {/* Right side (RTL: appears first) */}
                    <div
                      className={`${
                        !isEven ? 'opacity-100' : 'opacity-0 pointer-events-none'
                      }`}
                    >
                      {!isEven && (
                        <motion.div
                          initial={{ opacity: 0, x: 30 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, margin: '-80px' }}
                          transition={{ duration: 0.5, delay: 0.1 }}
                          className="rounded-[24px] glass-card p-5 ml-auto max-w-md transition-all duration-500"
                          style={
                            isActive
                              ? {
                                  boxShadow:
                                    '0 0 30px rgba(42, 157, 255, 0.1)',
                                }
                              : {}
                          }
                        >
                          <div className="flex items-center gap-3 mb-3">
                            <Icon
                              className={`w-5 h-5 transition-colors duration-500 ${
                                isActive
                                  ? 'text-osb-cyan'
                                  : 'text-osb-navy/30'
                              }`}
                            />
                            <h3 className="text-base font-bold text-osb-navy leading-relaxed">
                              {step.title}
                            </h3>
                          </div>
                          <p className="text-sm leading-relaxed text-osb-navy/60">
                            {step.description}
                          </p>
                        </motion.div>
                      )}
                    </div>

                    {/* Center circle */}
                    <div className="flex flex-col items-center">
                      <motion.div
                        className={`
                          w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold
                          transition-all duration-500 z-10 bg-white
                          ${isActive ? 'text-white' : 'text-osb-navy/40 border-2 border-osb-navy/10'}
                        `}
                        style={
                          isActive
                            ? {
                                background:
                                  'linear-gradient(135deg, #1E65B5, #2A9DFF, #59B2FF)',
                                boxShadow:
                                  '0 0 20px rgba(42, 157, 255, 0.3), 0 0 40px rgba(42, 157, 255, 0.1)',
                              }
                            : {}
                        }
                        animate={
                          isActive
                            ? { scale: [1, 1.1, 1] }
                            : { scale: 1 }
                        }
                        transition={
                          isActive
                            ? { duration: 0.4, ease: 'easeOut' }
                            : {}
                        }
                      >
                        {step.number}
                      </motion.div>
                    </div>

                    {/* Left side (RTL: appears second) */}
                    <div
                      className={`${
                        isEven ? 'opacity-100' : 'opacity-0 pointer-events-none'
                      }`}
                    >
                      {isEven && (
                        <motion.div
                          initial={{ opacity: 0, x: -30 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, margin: '-80px' }}
                          transition={{ duration: 0.5, delay: 0.1 }}
                          className="rounded-[24px] glass-card p-5 mr-auto max-w-md transition-all duration-500"
                          style={
                            isActive
                              ? {
                                  boxShadow:
                                    '0 0 30px rgba(42, 157, 255, 0.1)',
                                }
                              : {}
                          }
                        >
                          <div className="flex items-center gap-3 mb-3">
                            <Icon
                              className={`w-5 h-5 transition-colors duration-500 ${
                                isActive
                                  ? 'text-osb-cyan'
                                  : 'text-osb-navy/30'
                              }`}
                            />
                            <h3 className="text-base font-bold text-osb-navy leading-relaxed">
                              {step.title}
                            </h3>
                          </div>
                          <p className="text-sm leading-relaxed text-osb-navy/60">
                            {step.description}
                          </p>
                        </motion.div>
                      )}
                    </div>
                  </div>

                  {/* Mobile layout */}
                  <div className="md:hidden flex items-start gap-4 pl-4">
                    {/* Circle on the right */}
                    <div className="flex flex-col items-center shrink-0 pt-1">
                      <motion.div
                        className={`
                          w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold
                          transition-all duration-500 z-10 bg-white
                          ${
                            isActive
                              ? 'text-white'
                              : 'text-osb-navy/40 border-2 border-osb-navy/10'
                          }
                        `}
                        style={
                          isActive
                            ? {
                                background:
                                  'linear-gradient(135deg, #1E65B5, #2A9DFF, #59B2FF)',
                                boxShadow:
                                  '0 0 15px rgba(42, 157, 255, 0.3)',
                              }
                            : {}
                        }
                        animate={
                          isActive
                            ? { scale: [1, 1.1, 1] }
                            : { scale: 1 }
                        }
                        transition={
                          isActive ? { duration: 0.4 } : {}
                        }
                      >
                        {step.number}
                      </motion.div>
                    </div>

                    {/* Card on the left */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-50px' }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      className="flex-1 rounded-[20px] glass-card p-4 transition-all duration-500"
                      style={
                        isActive
                          ? {
                              boxShadow:
                                '0 0 20px rgba(42, 157, 255, 0.08)',
                            }
                          : {}
                      }
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Icon
                          className={`w-4 h-4 transition-colors duration-500 ${
                            isActive
                              ? 'text-osb-cyan'
                              : 'text-osb-navy/30'
                          }`}
                        />
                        <h3 className="text-sm font-bold text-osb-navy leading-relaxed">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-xs leading-relaxed text-osb-navy/60">
                        {step.description}
                      </p>
                    </motion.div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Process Cards Section */}
        <div className="mt-20">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="text-2xl md:text-3xl font-extrabold gradient-text text-center mb-10 inline-flex items-center gap-3"
          >
            <img src="/icon.png" alt="" className="w-7 h-7 md:w-9 md:h-9 shrink-0" />
            كيف نعمل معك؟
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {processCards.map((card, index) => (
              <ProcessCardItem key={index} card={card} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
