'use client'

import { motion } from 'framer-motion'
import { Sparkles, ArrowDown } from 'lucide-react'

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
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
        className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight"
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
                  ? 'gradient-text'
                  : 'text-osb-navy'
              }
            >
              {word}
            </motion.span>
          ))}
        </span>

        {/* Line 2 */}
        <span className="flex flex-wrap justify-center gap-x-3 mt-2">
          {line2Words.map((word, i) => (
            <motion.span
              key={`l2-${i}`}
              variants={wordVariant}
              className={
                word === 'نشخّص' || word === 'نحدد' || word === 'ننفّذ'
                  ? 'gradient-text'
                  : 'text-osb-navy/80'
              }
            >
              {word}
            </motion.span>
          ))}
        </span>
      </motion.h1>
    </div>
  )
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden geo-grid"
    >
      {/* Animated ambient light blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute w-[500px] h-[500px] md:w-[700px] md:h-[700px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, #2A9DFF 0%, transparent 70%)',
            top: '10%',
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
          className="absolute w-[400px] h-[400px] md:w-[600px] md:h-[600px] rounded-full opacity-15"
          style={{
            background: 'radial-gradient(circle, #59B2FF 0%, transparent 70%)',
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
        <motion.div
          className="absolute w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, #1E65B5 0%, transparent 70%)',
            top: '50%',
            left: '40%',
          }}
          animate={{
            x: [0, -20, 30, 0],
            y: [0, 20, -30, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center pt-20">
        {/* Heading */}
        <AnimatedHeading />

        {/* Subtitle */}
        <motion.p
          className="mt-8 text-base md:text-lg leading-relaxed text-osb-navy/60 max-w-3xl mx-auto"
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.8, duration: 0.8, ease: 'easeOut' }}
        >
          كثير من الأعمال تفشل ليس لأن الفكرة سيئة — بل لأنها بُنيت بالشكل الخطأ من البداية.
          الفكرة وحدها لا تكفي, الطريقة التي يبدأ بها المشروع هي ما يصنع نجاحه.
          في OSB نبدأ بتشخيص فكرتك وفهم نشاطك، ثم نحدد لك الطريق الصحيح
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 2.2, duration: 0.8, ease: 'easeOut' }}
        >
          {/* Primary CTA */}
          <a
            href="#consultation"
            className="group inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-l from-osb-royal to-osb-cyan text-white font-bold text-base shadow-xl shadow-osb-cyan/25 animate-pulse-glow hover:shadow-2xl hover:shadow-osb-cyan/40 transition-all duration-300 hover:scale-[1.02]"
          >
            <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            احجز استشارتك المجانية
          </a>

          {/* Secondary CTA */}
          <a
            href="#services"
            className="group inline-flex items-center gap-2 px-8 py-4 rounded-full glass-card text-osb-royal font-bold text-base hover:bg-osb-cyan/10 transition-all duration-300 hover:scale-[1.02]"
          >
            خدماتنا
            <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="mt-16 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 1 }}
        >
          <span className="text-xs text-osb-navy/30">اكتشف المزيد</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-4 h-4 text-osb-cyan/40" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
