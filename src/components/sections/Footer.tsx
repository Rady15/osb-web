'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Clock, Twitter, Linkedin, Instagram } from 'lucide-react'
import { usePathname } from 'next/navigation'

interface QuickLink {
  label: string
  href: string
}

const quickLinks: QuickLink[] = [
  { label: 'الرئيسية', href: '/' },
  { label: 'من نحن', href: '/about' },
  { label: 'خدماتنا', href: '/services' },
  { label: 'كيف نعمل', href: '/how-we-work' },
  { label: 'استشارة مجانية', href: '/consultation' },
  { label: 'تواصل معنا', href: '/contact' },
]

const socialLinks = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Instagram, href: '#', label: 'Instagram' },
]

export default function Footer() {
  const pathname = usePathname()

  return (
    <footer className="relative mt-auto text-white/80 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/footer.png"
          alt=""
          className="w-full h-full object-cover object-center"
          aria-hidden
        />
      </div>

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#06182C]/90 via-[#06182C]/85 to-[#06182C]/95" />
      {/* Brand gradient accent */}
      <div className="absolute inset-0 bg-gradient-to-bl from-osb-royal/20 via-transparent to-osb-cyan/10" />

      {/* Gradient separator at top */}
      <div className="absolute top-0 right-0 left-0 h-[1px] bg-gradient-to-l from-transparent via-osb-cyan/40 to-transparent z-10" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top section - Logo + Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="pt-14 pb-10 border-b border-white/10"
        >
          <div className="flex flex-col md:flex-row items-start gap-6">
            <img
              src="/osb.png"
              alt="OSB - One Stop Business"
              className="h-14 w-auto object-contain shrink-0 brightness-0 invert"
            />
            <p className="text-white/60 text-sm md:text-base leading-relaxed max-w-xl">
              كل ما يحتاجه بزنسك في تواصل واحد. نشخّص فكرتك، نحدد الكيان الصح، ونوجّهك خطوة بخطوة.
            </p>
          </div>
        </motion.div>

        {/* Middle section - 3 Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 py-10">
          {/* Column 1 - Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <h4 className="text-base font-bold text-white mb-4">روابط سريعة</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => {
                const isActive = pathname === link.href
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`text-sm transition-colors duration-300 ${
                        isActive
                          ? 'text-osb-cyan font-semibold'
                          : 'text-white/50 hover:text-osb-cyan'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </motion.div>

          {/* Column 2 - Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <h4 className="text-base font-bold text-white mb-4">تواصل معنا</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:info@osb.sa"
                  className="flex items-center gap-3 text-sm text-white/50 hover:text-osb-cyan transition-colors duration-300"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  info@osb.sa
                </a>
              </li>
              <li>
                <a
                  href="tel:+966500000000"
                  className="flex items-center gap-3 text-sm text-white/50 hover:text-osb-cyan transition-colors duration-300"
                  dir="ltr"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span dir="ltr">+966 50 000 0000</span>
                </a>
              </li>
              <li>
                <div className="flex items-center gap-3 text-sm text-white/50">
                  <MapPin className="w-4 h-4 shrink-0" />
                  المملكة العربية السعودية
                </div>
              </li>
            </ul>
          </motion.div>

          {/* Column 3 - Working Hours */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <h4 className="text-base font-bold text-white mb-4">أوقات العمل</h4>
            <div className="flex items-start gap-3 text-sm text-white/50">
              <Clock className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <p>أوقات العمل</p>
                <p className="mt-1">الأحد–الخميس ٨ص–٦م</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40 text-center sm:text-right">
            © ٢٠٢٥ OSB — One Stop Business | جميع الحقوق محفوظة المملكة العربية السعودية
          </p>
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="text-white/40 hover:text-osb-cyan transition-colors duration-300"
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
