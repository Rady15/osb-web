'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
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
  },
  {
    number: 3,
    icon: Calculator,
    title: 'المحاسبة اليومية والمالية',
    description:
      'الأرقام الخطأ تقود لقرارات خاطئة. نحدد لك أي نظام محاسبي يناسب حجم عملك ومرحلته — ثم نوصلك بمحاسب قانوني معتمد يضمن توافقك مع متطلبات هيئة الزكاة والضريبة والجمارك. محاسبة يومية، قوائم مالية، إقرارات ضريبية.',
  },
  {
    number: 4,
    icon: Megaphone,
    title: 'التسويق الرقمي وبناء العلامة التجارية',
    description:
      'كثيرون يصرفون على التسويق قبل أن يكون المنتج والرسالة واضحَين. نساعدك في تحديد موقعك التنافسي وجمهورك المستهدف أولاً — ثم نبني الاستراتيجية التسويقية الصحيحة وننفذها. هوية بصرية، إدارة حسابات، إنتاج محتوى، وإعلانات مدفوعة بنتائج قابلة للقياس.',
  },
  {
    number: 5,
    icon: Settings,
    title: 'الأنظمة الإدارية وأتمتة الأعمال',
    description:
      'النظام الخطأ يضيّع وقت فريقك ويزيد تعقيد عملك. نحلل عملياتك، نحدد ما تحتاجه فعلاً، ثم نصمم وننفذ الحل التقني المناسب لمرحلتك. كما نوفر حلولًا متكاملة تشمل: أنظمة CRM، وأنظمة ERP، وأتمتة العمليات والإجراءات اليومية لرفع الكفاءة وتحسين الأداء التشغيلي.',
  },
  {
    number: 6,
    icon: Building,
    title: 'تأجير المكاتب والعناوين التجارية',
    description:
      'عنوان تجاري معتمد أو مكتب مجهز بالكامل — نساعدك في الاختيار الانسب لاحتياجك الفعلي. مواقع مميزة في أفضل مناطق المملكة، مثالية للشركات المحلية الناشئة والمستثمرين الأجانب.',
  },
  {
    number: 7,
    icon: BarChart3,
    title: 'دراسات الجدوى الاقتصادية',
    description:
      'قبل أن تستثمر — نقرأ السوق معك. دراسات جدوى مبنية على بيانات حقيقية تعطيك إجابة واضحة: هل هذا المشروع مجدٍ؟ متى؟ وكيف؟ تحليل السوق، دراسة المنافسين، التوقعات المالية، وتقييم المخاطر.',
  },
  {
    number: 8,
    icon: FileCheck,
    title: 'المتابعة الحكومية وإدارة المنصات الرسمية',
    description:
      'الإجراءات الحكومية معقدة ومتغيرة — لا تضيّع وقتك فيها. نتولى متابعة كل منصة رسمية نيابةً عنك نجدد تراخيصك، ندير تصاريحك، ونبقيك ممتثلاً دائماً — دون أن تراجع أي جهة بنفسك.',
  },
]

function ServiceCard({
  service,
  index,
}: {
  service: Service
  index: number
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const Icon = service.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: 'easeOut',
      }}
      className="group relative rounded-[24px] glass-card gradient-border p-6 transition-all duration-500 hover:-translate-y-2 hover:glow-effect"
    >
      {/* Number badge */}
      <div
        className="inline-flex items-center justify-center w-10 h-10 rounded-full mb-4 text-white font-bold text-sm shrink-0"
        style={{
          background: 'linear-gradient(135deg, #1E65B5, #2A9DFF, #59B2FF)',
        }}
      >
        {service.number}
      </div>

      {/* Icon */}
      <div className="mb-4">
        <Icon className="w-8 h-8 text-osb-royal group-hover:text-osb-cyan transition-colors duration-300" />
      </div>

      {/* Title */}
      <h3 className="text-lg font-bold text-osb-navy mb-3 leading-relaxed group-hover:text-osb-royal transition-colors duration-300">
        {service.title}
      </h3>

      {/* Description */}
      <p className="text-sm leading-relaxed text-osb-navy/60 mb-4">
        {service.description}
      </p>

      {/* Indicator pills (only for service 1) */}
      {service.indicators && (
        <div className="flex flex-wrap gap-2 mb-4">
          {service.indicators.map((indicator, i) => (
            <span
              key={i}
              className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-osb-cyan/10 text-osb-royal border border-osb-cyan/20"
            >
              {indicator}
            </span>
          ))}
        </div>
      )}

      {/* Extra text (only for service 1) */}
      {service.extra && (
        <p className="text-sm leading-relaxed text-osb-royal font-medium">
          {service.extra}
        </p>
      )}
    </motion.div>
  )
}

export default function ServicesSection() {
  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, margin: '-80px' })

  return (
    <section id="services" className="relative py-20 md:py-28 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full opacity-[0.03]"
          style={{
            background:
              'radial-gradient(circle, #2A9DFF 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold gradient-text mb-6">
            خدماتنا
          </h2>
          <p className="text-base md:text-lg leading-relaxed text-osb-navy/60 max-w-3xl mx-auto">
            نبدأ دائماً بفهم احتياجك الحقيقي — ثم نقدم لك بالضبط ما تحتاجه. لا
            تكاليف زائدة. لا خدمات لا تحتاجها.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.number} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
