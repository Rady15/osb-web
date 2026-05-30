'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Sparkles } from 'lucide-react'
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet'

const navLinks = [
  { label: 'الرئيسية', href: '#hero' },
  { label: 'من نحن', href: '#about' },
  { label: 'خدماتنا', href: '#services' },
  { label: 'كيف نعمل', href: '#journey' },
  { label: 'استشارة مجانية', href: '#consultation' },
  { label: 'تواصل معنا', href: '#consultation' },
]

function MagneticButton({ children, className }: { children: React.ReactNode; className?: string }) {
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    setPosition({ x: x * 0.3, y: y * 0.3 })
  }, [])

  const handleMouseLeave = useCallback(() => {
    setPosition({ x: 0, y: 0 })
  }, [])

  return (
    <motion.a
      href="#consultation"
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
    >
      {children}
    </motion.a>
  )
}

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href: string) => {
    setIsOpen(false)
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/80 backdrop-blur-md shadow-lg shadow-osb-navy/5 border-b border-osb-cyan/10'
          : 'bg-transparent'
      }`}
    >
      {isScrolled && (
        <div className="absolute bottom-0 right-0 left-0 h-[1px] bg-gradient-to-l from-transparent via-osb-cyan/30 to-transparent" />
      )}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Right side - Logo (RTL) */}
          <div className="flex items-center gap-3 shrink-0">
            <a href="#hero" onClick={(e) => { e.preventDefault(); handleNavClick('#hero') }}>
              <div className="flex items-center gap-3">
                <img
                  src="/osb.png"
                  alt="OSB - One Stop Business"
                  className="h-10 md:h-12 w-auto object-contain"
                />
                <span className="hidden sm:block text-xs text-osb-navy/60 font-medium leading-tight">
                  نشخّص. نوجّه. ننفّذ.
                </span>
              </div>
            </a>
          </div>

          {/* Center - Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick(link.href)
                }}
                className="relative px-3 py-2 text-sm font-medium text-osb-navy/70 hover:text-osb-royal transition-colors duration-300 rounded-lg hover:bg-osb-cyan/5 group"
              >
                {link.label}
                <span className="absolute bottom-1 right-1/2 translate-x-1/2 w-0 h-0.5 bg-gradient-to-l from-osb-royal to-osb-cyan rounded-full transition-all duration-300 group-hover:w-3/4" />
              </a>
            ))}
          </nav>

          {/* Left side - CTA Button (RTL) */}
          <div className="flex items-center gap-3">
            <MagneticButton className="hidden md:inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-l from-osb-royal to-osb-cyan text-white font-semibold text-sm shadow-lg shadow-osb-cyan/20 animate-pulse-glow hover:shadow-xl hover:shadow-osb-cyan/30 transition-shadow duration-300">
              <Sparkles className="w-4 h-4" />
              احجز استشارتك المجانية
            </MagneticButton>

            {/* Mobile Menu */}
            <div className="lg:hidden">
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                  <button
                    className="p-2 rounded-xl text-osb-navy hover:bg-osb-cyan/10 transition-colors"
                    aria-label="فتح القائمة"
                  >
                    <Menu className="w-6 h-6" />
                  </button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] bg-osb-neutral border-osb-cyan/10">
                  <SheetTitle className="sr-only">القائمة الرئيسية</SheetTitle>
                  <div className="flex flex-col gap-6 pt-8 pr-2">
                    {/* Mobile Logo */}
                    <div className="flex items-center gap-3 mb-2">
                      <img
                        src="/osb.png"
                        alt="OSB - One Stop Business"
                        className="h-10 w-auto object-contain"
                      />
                      <span className="text-xs text-osb-navy/60 font-medium">نشخّص. نوجّه. ننفّذ.</span>
                    </div>

                    {/* Mobile Nav Links */}
                    <nav className="flex flex-col gap-1">
                      {navLinks.map((link, i) => (
                        <motion.a
                          key={link.href}
                          href={link.href}
                          initial={{ opacity: 0, x: 30 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05, duration: 0.3 }}
                          onClick={(e) => {
                            e.preventDefault()
                            handleNavClick(link.href)
                          }}
                          className="flex items-center gap-3 px-4 py-3 text-base font-medium text-osb-navy/80 hover:text-osb-royal hover:bg-osb-cyan/5 rounded-xl transition-colors"
                        >
                          {link.label}
                        </motion.a>
                      ))}
                    </nav>

                    {/* Mobile CTA */}
                    <a
                      href="#consultation"
                      onClick={(e) => {
                        e.preventDefault()
                        handleNavClick('#consultation')
                      }}
                      className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-l from-osb-royal to-osb-cyan text-white font-semibold text-sm animate-pulse-glow mt-4"
                    >
                      <Sparkles className="w-4 h-4" />
                      احجز استشارتك المجانية
                    </a>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  )
}
