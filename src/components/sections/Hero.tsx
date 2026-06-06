'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, ArrowDown, ChevronLeft, ChevronRight } from 'lucide-react'

const heroImages = [
  {
    src: '/hero-business-meeting.jpg',
    alt: 'اجتماع أعمال احترافي',
  },
  {
    src: '/hero-modern-office.jpg',
    alt: 'مكتب عصري',
  },
  {
    src: '/hero-handshake.png',
    alt: 'شراكة أعمال',
  },
  {
    src: '/hero-tech-global.jpg',
    alt: 'شبكة أعمال عالمية',
  },
]

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.6,
    },
  },
}

const wordVariant = {
  hidden: { opacity: 0, y: 20, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

function AnimatedHeading() {
  const line1Words = 'كل ما يحتاجه بزنسك — في تواصل واحد'.split(' ')
  const line2Words = 'نشخّص فكرتك. نحدد احتياجك. ثم ننفّذ معك.'.split(' ')

  return (
    <div className="space-y-4">
      <motion.h1
        className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold leading-tight"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {/* Line 1 */}
        <span className="flex flex-wrap justify-center gap-x-3">
          {line1Words.map((word, i) => (
            <motion.span
              key={`l1-${i}`}
              variants={wordVariant}
              className={
                word === 'بزنسك' || word === 'تواصل'
                  ? 'text-osb-cyan drop-shadow-[0_0_20px_rgba(42,157,255,0.5)]'
                  : 'text-white drop-shadow-lg'
              }
            >
              {word}
            </motion.span>
          ))}
        </span>
      </motion.h1>

      {/* Line 2 — smaller */}
      <motion.div
        className="text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <span className="flex flex-wrap justify-center gap-x-3">
          {line2Words.map((word, i) => (
            <motion.span
              key={`l2-${i}`}
              variants={wordVariant}
              className={
                word === 'نشخّص' || word === 'نحدد' || word === 'ننفّذ'
                  ? 'text-osb-cyan drop-shadow-[0_0_20px_rgba(42,157,255,0.5)]'
                  : 'text-white/90 drop-shadow-lg'
              }
            >
              {word}
            </motion.span>
          ))}
        </span>
      </motion.div>
    </div>
  )
}

/* ---------- Background image slide ---------- */
function BackgroundSlide({
  image,
  direction,
}: {
  image: typeof heroImages[number]
  direction: 'forward' | 'backward'
}) {
  return (
    <motion.div
      key={image.src}
      initial={{ opacity: 0, scale: direction === 'forward' ? 1.08 : 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: direction === 'forward' ? 0.95 : 1.08 }}
      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0"
    >
      <img
        src={image.src}
        alt={image.alt}
        className="w-full h-full object-cover object-center"
        loading="eager"
      />
    </motion.div>
  )
}

/* ---------- Progress dots ---------- */
function SlideDots({
  total,
  current,
  onSelect,
}: {
  total: number
  current: number
  onSelect: (i: number) => void
}) {
  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          onClick={() => onSelect(i)}
          aria-label={`الانتقال للصورة ${i + 1}`}
          className="relative group"
        >
          {/* Track */}
          <span className="block w-8 h-1 rounded-full bg-white/20 overflow-hidden transition-all duration-300 group-hover:bg-white/30">
            {/* Fill */}
            <motion.span
              className="block h-full rounded-full bg-osb-cyan"
              initial={{ width: '0%' }}
              animate={{
                width: i === current ? '100%' : '0%',
              }}
              transition={
                i === current
                  ? { duration: 6, ease: 'linear' }
                  : { duration: 0.3 }
              }
            />
          </span>
        </button>
      ))}
    </div>
  )
}

/* ---------- Main Hero ---------- */
export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward')

  const goToSlide = useCallback(
    (index: number) => {
      setDirection(index > currentSlide ? 'forward' : 'backward')
      setCurrentSlide(index)
    },
    [currentSlide],
  )

  const nextSlide = useCallback(() => {
    setDirection('forward')
    setCurrentSlide((prev) => (prev + 1) % heroImages.length)
  }, [])

  const prevSlide = useCallback(() => {
    setDirection('backward')
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length)
  }, [])

  // Auto-advance
  useEffect(() => {
    const interval = setInterval(nextSlide, 6000)
    return () => clearInterval(interval)
  }, [nextSlide])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* ===== BACKGROUND IMAGES ===== */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait" custom={direction}>
          <BackgroundSlide
            image={heroImages[currentSlide]}
            direction={direction}
          />
        </AnimatePresence>
      </div>

      {/* ===== OVERLAY LAYERS ===== */}
      {/* Dark base overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#06182C]/80 via-[#06182C]/60 to-[#06182C]/85 z-[1]" />

      {/* Gradient from brand blue */}
      <div className="absolute inset-0 bg-gradient-to-bl from-osb-royal/30 via-transparent to-osb-navy/40 z-[1]" />

      {/* Radial vignette */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 30%, rgba(6,24,44,0.6) 100%)',
        }}
      />

      {/* Animated ambient light blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-[2]">
        <motion.div
          className="absolute w-[400px] h-[400px] sm:w-[500px] sm:h-[500px] md:w-[700px] md:h-[700px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(42,157,255,0.15) 0%, transparent 70%)',
            top: '5%',
            right: '-10%',
          }}
          animate={{
            x: [0, -40, 20, 0],
            y: [0, 30, -20, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[600px] md:h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(89,178,255,0.1) 0%, transparent 70%)',
            bottom: '5%',
            left: '-5%',
          }}
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -25, 15, 0],
            scale: [1, 0.95, 1.05, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      {/* Geometric grid overlay */}
      <div className="absolute inset-0 geo-grid opacity-20 z-[2]" />

      {/* Subtle scan-line texture */}
      <div
        className="absolute inset-0 opacity-[0.03] z-[2] pointer-events-none"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(42,157,255,0.3) 2px, rgba(42,157,255,0.3) 4px)',
        }}
      />

      {/* ===== CONTENT ===== */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center pt-24 pb-28 md:pt-28 md:pb-32">
        {/* Logo badge */}
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-8 inline-block"
        >
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/[0.07] backdrop-blur-md border border-white/10">
            <img
              src="/osb.png"
              alt="OSB"
              className="h-7 w-auto object-contain brightness-0 invert"
            />
            <span className="text-white/70 text-sm font-semibold">One Stop Business</span>
          </div>
        </motion.div>

        {/* Heading */}
        <AnimatedHeading />

        {/* Subtitle */}
        <motion.p
          className="mt-8 text-sm sm:text-base md:text-lg leading-relaxed text-white/60 max-w-3xl mx-auto"
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 2, duration: 0.8, ease: 'easeOut' }}
        >
          كثير من الأعمال تفشل ليس لأن الفكرة سيئة — بل لأنها بُنيت بالشكل الخطأ من البداية.
          الفكرة وحدها لا تكفي، الطريقة التي يبدأ بها المشروع هي ما يصنع نجاحه.
          في OSB نبدأ بتشخيص فكرتك وفهم نشاطك، ثم نحدد لك الطريق الصحيح
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 2.4, duration: 0.8, ease: 'easeOut' }}
        >
          {/* Primary CTA */}
          <a
            href="#consultation"
            className="group inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-l from-osb-royal to-osb-cyan text-white font-bold text-base shadow-xl shadow-osb-cyan/30 animate-pulse-glow hover:shadow-2xl hover:shadow-osb-cyan/50 transition-all duration-300 hover:scale-[1.03]"
          >
            <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            احجز استشارتك المجانية
          </a>

          {/* Secondary CTA */}
          <a
            href="#services"
            className="group inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white/[0.07] backdrop-blur-md text-white font-bold text-base border border-white/15 hover:bg-white/[0.12] hover:border-osb-cyan/40 transition-all duration-300 hover:scale-[1.03]"
          >
            خدماتنا
            <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="mt-14 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.2, duration: 1 }}
        >
          <span className="text-xs text-white/30">اكتشف المزيد</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-4 h-4 text-osb-cyan/50" />
          </motion.div>
        </motion.div>
      </div>

      {/* ===== NAVIGATION ARROWS ===== */}
      <div className="absolute inset-y-0 right-3 sm:right-6 flex items-center z-20">
        <button
          onClick={prevSlide}
          className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/[0.07] backdrop-blur-md border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/[0.12] hover:border-osb-cyan/30 transition-all duration-300"
          aria-label="الصورة السابقة"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
      <div className="absolute inset-y-0 left-3 sm:left-6 flex items-center z-20">
        <button
          onClick={nextSlide}
          className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/[0.07] backdrop-blur-md border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/[0.12] hover:border-osb-cyan/30 transition-all duration-300"
          aria-label="الصورة التالية"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      </div>

      {/* ===== PROGRESS DOTS ===== */}
      <SlideDots
        total={heroImages.length}
        current={currentSlide}
        onSelect={goToSlide}
      />
    </section>
  )
}
