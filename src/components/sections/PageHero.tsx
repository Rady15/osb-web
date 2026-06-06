'use client'

import { motion } from 'framer-motion'

interface PageHeroProps {
  title: string
  subtitle?: string
  description?: string
  breadcrumbs?: { label: string; href: string }[]
}

const wordVariant = {
  hidden: { opacity: 0, y: 20, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.5, ease: 'easeOut' as const },
  },
}

const containerVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
}

export default function PageHero({
  title,
  subtitle,
  description,
  breadcrumbs,
}: PageHeroProps) {
  const words = title.split(' ')

  return (
    <section className="relative pb-16 md:pb-20 overflow-hidden">
      {/* Background layers — start below the fixed navbar (h-16 md:h-20) */}
      <div className="absolute top-16 md:top-20 inset-x-0 bottom-0">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="/hero-modern-office.jpg"
            alt=""
            className="w-full h-full object-cover object-center"
            aria-hidden
          />
        </div>

        {/* Dark base overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#06182C]/70 via-[#06182C]/50 to-[#06182C]/80 z-[1]" />

        {/* Brand gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-bl from-osb-royal/20 via-transparent to-osb-navy/30 z-[1]" />

        {/* Radial vignette */}
        <div
          className="absolute inset-0 z-[1]"
          style={{
            background:
              'radial-gradient(ellipse at center, transparent 40%, rgba(6,24,44,0.4) 100%)',
          }}
        />

        {/* Animated ambient light blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-[2]">
          <motion.div
            className="absolute w-[400px] h-[400px] md:w-[600px] md:h-[600px] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(42,157,255,0.18) 0%, transparent 70%)',
              top: '0%',
              right: '-10%',
            }}
            animate={{
              x: [0, -40, 20, 0],
              y: [0, 30, -20, 0],
              scale: [1, 1.1, 0.95, 1],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(89,178,255,0.12) 0%, transparent 70%)',
              bottom: '0%',
              left: '-5%',
            }}
            animate={{
              x: [0, 30, -20, 0],
              y: [0, -25, 15, 0],
              scale: [1, 0.95, 1.05, 1],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        {/* Geometric grid overlay */}
        <div className="absolute inset-0 geo-grid opacity-20 z-[2]" />
      </div>

      {/* Content — pushed below navbar via top padding */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center pt-24 md:pt-32">
        {/* Title */}
        <motion.h1
          className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold leading-tight"
          variants={containerVariant}
          initial="hidden"
          animate="visible"
        >
          <span className="flex flex-wrap justify-center gap-x-3">
            {words.map((word, i) => {
              const isAccent = subtitle && word === subtitle
              return (
                <motion.span
                  key={i}
                  variants={wordVariant}
                  className={
                    isAccent
                      ? 'text-osb-cyan drop-shadow-[0_0_20px_rgba(42,157,255,0.5)]'
                      : 'text-white drop-shadow-lg'
                  }
                >
                  {word}
                </motion.span>
              )
            })}
          </span>
        </motion.h1>

        {/* Description */}
        {description && (
          <motion.p
            className="mt-6 text-sm sm:text-base md:text-lg leading-relaxed text-white/60 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8, ease: 'easeOut' }}
          >
            {description}
          </motion.p>
        )}

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-8 mx-auto w-24 h-1.5 rounded-full bg-gradient-to-l from-osb-royal to-osb-cyan"
        />

        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <motion.nav
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.5 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-2 text-xs md:text-sm"
            aria-label="مسار التنقل"
          >
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-2">
                {i > 0 && <span className="text-white/30">/</span>}
                {i === breadcrumbs.length - 1 ? (
                  <span className="text-osb-cyan font-semibold">{crumb.label}</span>
                ) : (
                  <a
                    href={crumb.href}
                    className="text-white/50 hover:text-osb-cyan transition-colors"
                  >
                    {crumb.label}
                  </a>
                )}
              </span>
            ))}
          </motion.nav>
        )}
      </div>
    </section>
  )
}
