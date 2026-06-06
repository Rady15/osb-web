'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Menu, Sparkles } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet'

interface NavLink {
  label: string
  href: string
}

const navLinks: NavLink[] = [
  { label: 'الرئيسية', href: '/' },
  { label: 'من نحن', href: '/about' },
  { label: 'خدماتنا', href: '/services' },
  { label: 'كيف نعمل', href: '/how-we-work' },
  { label: 'استشارة مجانية', href: '/consultation' },
  { label: 'تواصل معنا', href: '/contact' },
]

function MagneticLink({
  href,
  className,
  onClick,
  children,
}: {
  href: string
  className?: string
  onClick?: () => void
  children: React.ReactNode
}) {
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
    <motion.span
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      className="inline-block"
    >
      <Link href={href} onClick={onClick} className={className}>
        {children}
      </Link>
    </motion.span>
  )
}

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isHome = pathname === '/'

  const handleHomeClick = (e: React.MouseEvent) => {
    setIsOpen(false)
    if (isHome) {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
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
            <Link href="/" onClick={handleHomeClick} aria-label="OSB - الصفحة الرئيسية">
              <div className="flex items-center gap-3">
                <img
                  src="/osb.png"
                  alt="OSB - One Stop Business"
                  className={`h-10 md:h-12 w-auto object-contain transition-all duration-500 ${
                    !isScrolled ? 'brightness-0 invert' : ''
                  }`}
                />
                <span className={`hidden sm:block text-xs font-medium leading-tight transition-colors duration-500 ${
                    !isScrolled ? 'text-white/80' : 'text-osb-navy/60'
                  }`}>
                  نشخّص. نوجّه. ننفّذ.
                </span>
              </div>
            </Link>
          </div>

          {/* Center - Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`relative px-3 py-2 text-sm font-medium transition-colors duration-300 rounded-lg group ${
                    isActive
                      ? !isScrolled
                        ? 'text-white'
                        : 'text-osb-royal bg-osb-cyan/5'
                      : !isScrolled
                        ? 'text-white/80 hover:text-white'
                        : 'text-osb-navy/70 hover:text-osb-royal hover:bg-osb-cyan/5'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-1 right-1/2 translate-x-1/2 h-0.5 bg-gradient-to-l from-osb-royal to-osb-cyan rounded-full transition-all duration-300 ${
                      isActive ? 'w-3/4' : 'w-0 group-hover:w-3/4'
                    }`}
                  />
                </Link>
              )
            })}
          </nav>

          {/* Left side - CTA Button (RTL) */}
          <div className="flex items-center gap-3">
            <MagneticLink
              href="/consultation"
              className="hidden md:inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-l from-osb-royal to-osb-cyan text-white font-semibold text-sm shadow-lg shadow-osb-cyan/20 animate-pulse-glow hover:shadow-xl hover:shadow-osb-cyan/30 transition-shadow duration-300"
              onClick={() => setIsOpen(false)}
            >
              <Sparkles className="w-4 h-4" />
              احجز استشارتك المجانية
            </MagneticLink>

            {/* Mobile Menu */}
            <div className="lg:hidden">
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                  <button
                    className={`p-2 rounded-xl transition-colors ${
                      !isScrolled ? 'text-white hover:bg-white/10' : 'text-osb-navy hover:bg-osb-cyan/10'
                    }`}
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
                      <Link href="/" onClick={handleHomeClick} aria-label="OSB - الصفحة الرئيسية">
                        <img
                          src="/osb.png"
                          alt="OSB - One Stop Business"
                          className="h-10 w-auto object-contain"
                        />
                      </Link>
                      <span className="text-xs text-osb-navy/60 font-medium">نشخّص. نوجّه. ننفّذ.</span>
                    </div>

                    {/* Mobile Nav Links */}
                    <nav className="flex flex-col gap-1">
                      {navLinks.map((link, i) => {
                        const isActive = pathname === link.href
                        return (
                          <motion.div
                            key={link.label}
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05, duration: 0.3 }}
                          >
                            <Link
                              href={link.href}
                              onClick={() => setIsOpen(false)}
                              className={`flex items-center gap-3 px-4 py-3 text-base font-medium rounded-xl transition-colors ${
                                isActive
                                  ? 'text-osb-royal bg-osb-cyan/5'
                                  : 'text-osb-navy/80 hover:text-osb-royal hover:bg-osb-cyan/5'
                              }`}
                            >
                              {link.label}
                            </Link>
                          </motion.div>
                        )
                      })}
                    </nav>

                    {/* Mobile CTA */}
                    <Link
                      href="/consultation"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-l from-osb-royal to-osb-cyan text-white font-semibold text-sm animate-pulse-glow mt-4"
                    >
                      <Sparkles className="w-4 h-4" />
                      احجز استشارتك المجانية
                    </Link>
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
