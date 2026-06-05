'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import {
  Building2,
  Scale,
  Calculator,
  Megaphone,
  Settings,
  Building,
  BarChart3,
  FileCheck,
  type LucideIcon,
} from 'lucide-react'

interface Service {
  number: number
  icon: LucideIcon
  title: string
  description: string
  image: string
  indicators?: string[]
  extra?: string
}

const services: Service[] = [
  {
    number: 1,
    icon: Building2,
    title: 'تأسيس الشركات والكيانات القانونية',
    description:
      'نساعدك في اختيار الكيان القانوني المناسب لنشاطك — لأن الاختيار الخطأ يكلّفك وقتاً ومالاً في المستقبل.',
    image: '/service-company-formation.jpg',
    indicators: [
      'نوع الشركة المناسب',
      'هيكل الملكية',
      'رأس المال المطلوب',
      'الأنشطة التجارية الصحيحة',
    ],
    extra: 'بعد التحديد، نُنهي جميع إجراءات التأسيس جميع الجهات المختصة حتى تحصل على سجلك التجاري.',
  },
  {
    number: 2,
    icon: Scale,
    title: 'الاستشارات القانونية',
    description:
      'قبل توقيع أي عقد أو اتخاذ أي خطوة قانونية، اجعلنا نقطة البداية. ندرس موقفك، نوضح لك المخاطر المحتملة، ثم نوجه بالجهة المناسبة لضمان حماية مصلحتك. كما نعمل على صياغة العقود ومراجعتها، التمثيل أمام الجهات القضائية والإدارية، وضمان الامتثال الكامل للأنظمة السعودية.',
    image: '/service-legal.jpg',
  },
  {
    number: 3,
    icon: Calculator,
    title: 'المحاسبة اليومية والمالية',
    description:
      'الأرقام الخطأ تقود لقرارات خاطئة. نحدد لك أي نظام محاسبي يناسب حجم عملك ومرحلته — ثم نوصلك بمحاسب قانوني معتمد يضمن توافقك مع متطلبات هيئة الزكاة والضريبة والجمارك. محاسبة يومية، قوائم مالية، إقرارات ضريبية.',
    image: '/service-accounting.jpg',
  },
  {
    number: 4,
    icon: Megaphone,
    title: 'التسويق الرقمي وبناء العلامة التجارية',
    description:
      'كثيرون يصرفون على التسويق قبل أن يكون المنتج والرسالة واضحَين. نساعدك في تحديد موقعك التنافسي وجمهورك المستهدف أولاً — ثم نبني الاستراتيجية التسويقية الصحيحة وننفذها. هوية بصرية، إدارة حسابات، إنتاج محتوى، وإعلانات مدفوعة بنتائج قابلة للقياس.',
    image: '/service-marketing.jpg',
  },
  {
    number: 5,
    icon: Settings,
    title: 'الأنظمة الإدارية وأتمتة الأعمال',
    description:
      'النظام الخطأ يضيّع وقت فريقك ويزيد تعقيد عملك. نحلل عملياتك، نحدد ما تحتاجه فعلاً، ثم نصمم وننفذ الحل التقني المناسب لمرحلتك. كما نوفر حلولًا متكاملة تشمل: أنظمة CRM، وأنظمة ERP، وأتمتة العمليات والإجراءات اليومية لرفع الكفاءة وتحسين الأداء التشغيلي.',
    image: '/service-systems.jpg',
  },
  {
    number: 6,
    icon: Building,
    title: 'تأجير المكاتب والعناوين التجارية',
    description:
      'عنوان تجاري معتمد أو مكتب مجهز بالكامل — نساعدك في الاختيار الانسب لاحتياجك الفعلي. مواقع مميزة في أفضل مناطق المملكة، مثالية للشركات المحلية الناشئة والمستثمرين الأجانب.',
    image: '/service-offices.jpg',
  },
  {
    number: 7,
    icon: BarChart3,
    title: 'دراسات الجدوى الاقتصادية',
    description:
      'قبل أن تستثمر — نقرأ السوق معك. دراسات جدوى مبنية على بيانات حقيقية تعطيك إجابة واضحة: هل هذا المشروع مجدٍ؟ متى؟ وكيف؟ تحليل السوق، دراسة المنافسين، التوقعات المالية، وتقييم المخاطر.',
    image: '/service-feasibility.jpg',
  },
  {
    number: 8,
    icon: FileCheck,
    title: 'المتابعة الحكومية وإدارة المنصات الرسمية',
    description:
      'الإجراءات الحكومية معقدة ومتغيرة — لا تضيّع وقتك فيها. نتولى متابعة كل منصة رسمية نيابةً عنك نجدد تراخيصك، ندير تصاريحك، ونبقيك ممتثلاً دائماً — دون أن تراجع أي جهة بنفسك.',
    image: '/service-government.jpg',
  },
]

/* ============ SERVICE ROW (self-contained with its own useInView) ============ */
function ServiceRow({
  service,
  index,
}: {
  service: Service
  index: number
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const Icon = service.icon
  const isReversed = index % 2 === 1 // Odd services: text on right (RTL), image on left

  return (
    <div ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
        transition={{
          duration: 0.7,
          delay: 0.1,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="group"
      >
        <div
          className={`flex flex-col ${
            isReversed ? 'md:flex-row-reverse' : 'md:flex-row'
          } gap-6 md:gap-10 lg:gap-14 items-center`}
        >
          {/* Image Side */}
          <div className="w-full md:w-1/2 shrink-0">
            <div className="relative overflow-hidden rounded-[24px] md:rounded-[32px] aspect-[16/10] shadow-xl shadow-osb-navy/8">
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-osb-navy/30 via-transparent to-transparent pointer-events-none" />

              {/* Number badge on image */}
              <div
                className="absolute top-4 right-4 md:top-6 md:right-6 inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full text-white font-bold text-sm md:text-base shadow-lg"
                style={{
                  background: 'linear-gradient(135deg, #1E65B5, #2A9DFF, #59B2FF)',
                }}
              >
                {service.number}
              </div>

              {/* Icon badge on image */}
              <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 w-11 h-11 md:w-14 md:h-14 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg border border-white/30">
                <Icon className="w-5 h-5 md:w-7 md:h-7 text-osb-royal" />
              </div>
            </div>
          </div>

          {/* Text Side */}
          <div className="w-full md:w-1/2">
            <div className="space-y-4">
              {/* Number + Title */}
              <div className="flex items-center gap-3 md:gap-4">
                <div
                  className="shrink-0 inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-2xl text-white font-bold text-sm md:text-base"
                  style={{
                    background: 'linear-gradient(135deg, #1E65B5, #2A9DFF)',
                  }}
                >
                  {String(service.number).padStart(2, '0')}
                </div>
                <h3 className="text-xl md:text-2xl lg:text-[28px] font-extrabold text-osb-navy leading-tight">
                  {service.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-sm md:text-base leading-[1.85] text-osb-navy/65">
                {service.description}
              </p>

              {/* Indicator pills (only for service 1) */}
              {service.indicators && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {service.indicators.map((indicator, i) => (
                    <span
                      key={i}
                      className="inline-block px-3 py-1.5 rounded-full text-xs font-medium bg-osb-cyan/10 text-osb-royal border border-osb-cyan/20"
                    >
                      {indicator}
                    </span>
                  ))}
                </div>
              )}

              {/* Extra text (only for service 1) */}
              {service.extra && (
                <p className="text-sm md:text-base leading-relaxed text-osb-royal font-semibold pt-1">
                  {service.extra}
                </p>
              )}

              {/* Learn more link */}
              <div className="pt-2">
                <span className="inline-flex items-center gap-2 text-osb-cyan font-semibold text-sm md:text-base group/link cursor-pointer transition-colors duration-300 hover:text-osb-royal">
                  اعرف المزيد
                  <svg
                    className="w-4 h-4 transition-transform duration-300 group-hover/link:-translate-x-1 rtl:rotate-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m7-7 7 7-7 7" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Separator between services */}
      {index < services.length - 1 && (
        <div className="flex justify-center py-6 md:py-8">
          <div className="w-full max-w-xs h-px bg-gradient-to-r from-transparent via-osb-cyan/20 to-transparent" />
        </div>
      )}
    </div>
  )
}

/* ============ MAIN COMPONENT ============ */
export default function ServicesSection() {
  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, margin: '-80px' })

  return (
    <section id="services" className="relative py-20 md:py-28 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-osb-neutral/30 to-background pointer-events-none" />

      {/* Decorative circles */}
      <div
        className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-[0.03] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #2A9DFF 0%, transparent 70%)' }}
      />
      <div
        className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full opacity-[0.03] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #1E65B5 0%, transparent 70%)' }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold gradient-text mb-6">
            خدماتنا
          </h2>
          <p className="text-base md:text-lg leading-relaxed text-osb-navy/60 max-w-3xl mx-auto">
            نبدأ دائماً بفهم احتياجك الحقيقي — ثم نقدم لك بالضبط ما تحتاجه. لا
            تكاليف زائدة. لا خدمات لا تحتاجها.
          </p>
        </motion.div>

        {/* Services Rows — Alternating Layout */}
        <div className="space-y-6 md:space-y-8 lg:space-y-10">
          {services.map((service, index) => (
            <ServiceRow
              key={service.number}
              service={service}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
