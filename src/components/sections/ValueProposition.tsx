'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  Scale,
  Calculator,
  Megaphone,
  Settings,
  Building2,
  BarChart3,
  FileCheck,
  Monitor,
} from 'lucide-react'

const floatingIcons = [
  { Icon: Scale, delay: 0, duration: 8, orbit: 140, startAngle: 0 },
  { Icon: Calculator, delay: 1, duration: 10, orbit: 160, startAngle: 45 },
  { Icon: Megaphone, delay: 2, duration: 9, orbit: 130, startAngle: 90 },
  { Icon: Settings, delay: 0.5, duration: 11, orbit: 150, startAngle: 135 },
  { Icon: Building2, delay: 1.5, duration: 8.5, orbit: 120, startAngle: 180 },
  { Icon: BarChart3, delay: 2.5, duration: 10.5, orbit: 145, startAngle: 225 },
  { Icon: FileCheck, delay: 3, duration: 9.5, orbit: 135, startAngle: 270 },
  { Icon: Monitor, delay: 0.8, duration: 11.5, orbit: 155, startAngle: 315 },
]

function FloatingIconOrbit({
  Icon,
  delay,
  duration,
  orbit,
  startAngle,
}: {
  Icon: React.ElementType
  delay: number
  duration: number
  orbit: number
  startAngle: number
}) {
  return (
    <motion.div
      className="absolute"
      style={{
        width: 44,
        height: 44,
      }}
      animate={{
        x: [
          Math.cos(((startAngle) * Math.PI) / 180) * orbit,
          Math.cos(((startAngle + 180) * Math.PI) / 180) * orbit,
          Math.cos(((startAngle + 360) * Math.PI) / 180) * orbit,
        ],
        y: [
          Math.sin(((startAngle) * Math.PI) / 180) * orbit,
          Math.sin(((startAngle + 180) * Math.PI) / 180) * orbit,
          Math.sin(((startAngle + 360) * Math.PI) / 180) * orbit,
        ],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
    >
      <div className="w-11 h-11 rounded-full bg-gradient-to-bl from-osb-royal/10 to-osb-cyan/10 backdrop-blur-sm border border-osb-cyan/20 flex items-center justify-center shadow-md shadow-osb-cyan/10">
        <Icon className="w-5 h-5 text-osb-cyan" />
      </div>
    </motion.div>
  )
}

export default function ValueProposition() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })

  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Subtle gradient wash background */}
      <div className="absolute inset-0 bg-gradient-to-bl from-osb-cyan/[0.03] via-transparent to-osb-royal/[0.03] pointer-events-none" />

      <div
        ref={sectionRef}
        className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Visual Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative w-full lg:w-1/2 flex items-center justify-center min-h-[360px] md:min-h-[420px]"
          >
            {/* Central glowing card */}
            <div className="relative">
              {/* Glow behind */}
              <div className="absolute inset-0 -m-8 rounded-[32px] bg-gradient-to-bl from-osb-cyan/20 to-osb-royal/20 blur-3xl" />

              <div className="relative rounded-[32px] bg-gradient-to-bl from-osb-navy to-osb-royal p-10 md:p-12 text-center shadow-2xl shadow-osb-cyan/20 animate-pulse-glow">
                <img
                  src="/osb.png"
                  alt="OSB - One Stop Business"
                  className="h-16 md:h-20 w-auto object-contain mx-auto"
                />
                <p className="mt-3 text-osb-cyan-light/80 text-sm font-medium">
                  One Stop Business
                </p>
              </div>
            </div>

            {/* Floating icons in orbit */}
            <div className="absolute inset-0 flex items-center justify-center">
              {floatingIcons.map((item, i) => (
                <FloatingIconOrbit
                  key={i}
                  Icon={item.Icon}
                  delay={item.delay}
                  duration={item.duration}
                  orbit={item.orbit}
                  startAngle={item.startAngle}
                />
              ))}
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            className="w-full lg:w-1/2"
          >
            <p className="text-base md:text-lg lg:text-xl leading-loose md:leading-loose lg:leading-loose text-osb-navy/80 font-medium">
              نحن لا نبيع خدمات، نحن نلتزم معك كـ
              <span className="gradient-text font-bold">شريك نجاح</span>
              قبل أي خدمة، قبل أي عقد، قبل أي تكلفة — نجلس معك، نفهم فكرتك،
              ندرس نشاطك، ونحلل السوق ثم نقول لك بوضوح: هذا هو{' '}
              <span className="gradient-text font-bold">النوع الصحيح</span>{' '}
              لشركتك. هذا هو{' '}
              <span className="gradient-text font-bold">
                الترتيب الصحيح للخطوات
              </span>
              . هذا هو ما تحتاجه الآن — وما لا تحتاجه. بعد ذلك فقط —{' '}
              <span className="gradient-text font-bold">ننفّذ</span>.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
