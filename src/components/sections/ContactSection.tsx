'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  Globe,
  CheckCircle2,
} from 'lucide-react'

const contactChannels = [
  {
    icon: Phone,
    title: 'اتصل بنا',
    primary: '+966 50 000 0000',
    secondary: 'الأحد–الخميس ٨ص–٦م',
    href: 'tel:+966500000000',
    color: '#2A9DFF',
  },
  {
    icon: Mail,
    title: 'راسلنا',
    primary: 'info@osb.sa',
    secondary: 'نرد خلال 24 ساعة عمل',
    href: 'mailto:info@osb.sa',
    color: '#59B2FF',
  },
  {
    icon: MessageCircle,
    title: 'واتساب',
    primary: '+966 50 000 0000',
    secondary: 'تواصل مباشر وسريع',
    href: 'https://wa.me/966500000000',
    color: '#1E65B5',
  },
  {
    icon: MapPin,
    title: 'موقعنا',
    primary: 'المملكة العربية السعودية',
    secondary: 'الرياض – حي الملقا',
    href: '#',
    color: '#2A9DFF',
  },
]

const workingHours = [
  { day: 'الأحد', time: '٨:٠٠ ص – ٦:٠٠ م' },
  { day: 'الإثنين', time: '٨:٠٠ ص – ٦:٠٠ م' },
  { day: 'الثلاثاء', time: '٨:٠٠ ص – ٦:٠٠ م' },
  { day: 'الأربعاء', time: '٨:٠٠ ص – ٦:٠٠ م' },
  { day: 'الخميس', time: '٨:٠٠ ص – ٦:٠٠ م' },
  { day: 'الجمعة', time: 'إجازة' },
  { day: 'السبت', time: 'إجازة' },
]

function ContactCard({
  channel,
  index,
}: {
  channel: (typeof contactChannels)[number]
  index: number
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const Icon = channel.icon

  return (
    <motion.a
      ref={ref}
      href={channel.href}
      target={channel.href.startsWith('http') ? '_blank' : undefined}
      rel={channel.href.startsWith('http') ? 'noopener noreferrer' : undefined}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
      className="group relative rounded-[24px] glass-card gradient-border p-6 transition-all duration-500 hover:-translate-y-1 hover:glow-effect block"
    >
      <div className="flex items-start gap-4">
        <div
          className="inline-flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-[16px] shrink-0 transition-transform duration-500 group-hover:scale-110"
          style={{ backgroundColor: `${channel.color}15` }}
        >
          <Icon className="w-6 h-6 md:w-7 md:h-7" style={{ color: channel.color }} />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-base font-bold text-osb-navy mb-1">
            {channel.title}
          </h4>
          <p className="text-sm md:text-base font-semibold text-osb-royal mb-1 break-words" dir="ltr">
            {channel.primary}
          </p>
          <p className="text-xs text-osb-navy/60 leading-relaxed">
            {channel.secondary}
          </p>
        </div>
      </div>
    </motion.a>
  )
}

function SimpleContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
  }

  const fields = [
    { id: 'name', label: 'الاسم الكامل', type: 'text' },
    { id: 'email', label: 'البريد الإلكتروني', type: 'email' },
    { id: 'phone', label: 'رقم الجوال', type: 'tel' },
    { id: 'subject', label: 'موضوع الرسالة', type: 'text' },
  ]

  return (
    <div className="relative glass-card backdrop-blur-md rounded-[32px] gradient-border p-6 md:p-8">
      {!isSubmitted ? (
        <motion.form
          onSubmit={handleSubmit}
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
          }}
          className="space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {fields.map((field) => (
              <motion.div
                key={field.id}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                }}
                className="floating-label-group"
              >
                <input
                  id={field.id}
                  type={field.type}
                  required
                  value={(form as Record<string, string>)[field.id]}
                  onChange={(e) =>
                    setForm({ ...form, [field.id]: e.target.value })
                  }
                  placeholder=" "
                  className="peer w-full rounded-2xl border border-osb-cyan/10 bg-white/60 backdrop-blur-sm px-5 pt-6 pb-3 text-sm text-osb-navy outline-none transition-all duration-300 placeholder-shown:pt-5 placeholder-shown:pb-4 focus:ring-2 focus:ring-osb-cyan/40 focus:border-osb-cyan/40"
                />
                <label
                  htmlFor={field.id}
                  className="absolute top-5 right-5 text-sm text-osb-navy/50 transition-all duration-300 pointer-events-none peer-focus:translate-y-[-1.75rem] peer-focus:scale-[0.85] peer-focus:text-osb-cyan peer-[:not(:placeholder-shown)]:translate-y-[-1.75rem] peer-[:not(:placeholder-shown)]:scale-[0.85] peer-[:not(:placeholder-shown)]:text-osb-cyan origin-right"
                >
                  {field.label}
                </label>
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
            }}
            className="floating-label-group"
          >
            <textarea
              id="message"
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder=" "
              rows={5}
              className="peer w-full rounded-2xl border border-osb-cyan/10 bg-white/60 backdrop-blur-sm px-5 pt-6 pb-3 text-sm text-osb-navy outline-none transition-all duration-300 placeholder-shown:pt-5 placeholder-shown:pb-4 focus:ring-2 focus:ring-osb-cyan/40 focus:border-osb-cyan/40 resize-none"
            />
            <label
              htmlFor="message"
              className="absolute top-5 right-5 text-sm text-osb-navy/50 transition-all duration-300 pointer-events-none peer-focus:translate-y-[-1.75rem] peer-focus:scale-[0.85] peer-focus:text-osb-cyan peer-[:not(:placeholder-shown)]:translate-y-[-1.75rem] peer-[:not(:placeholder-shown)]:scale-[0.85] peer-[:not(:placeholder-shown)]:text-osb-cyan origin-right"
            >
              رسالتك
            </label>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
            }}
          >
            <button
              type="submit"
              className="w-full py-4 rounded-full bg-gradient-to-l from-[#06182C] via-[#1E65B5] to-[#2A9DFF] text-white font-bold text-base shadow-lg shadow-osb-cyan/20 animate-pulse-glow hover:shadow-xl hover:shadow-osb-cyan/30 transition-shadow duration-300 flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              إرسال الرسالة
            </button>
          </motion.div>
        </motion.form>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col items-center justify-center py-10 text-center space-y-4"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.2 }}
          >
            <CheckCircle2 className="w-16 h-16 text-osb-cyan" />
          </motion.div>
          <h3 className="text-2xl font-extrabold gradient-text">تم إرسال رسالتك!</h3>
          <p className="text-osb-navy/70 text-sm max-w-sm">
            شكراً لتواصلك معنا. سنرد عليك في أقرب وقت ممكن.
          </p>
        </motion.div>
      )}
    </div>
  )
}

export default function ContactSection() {
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true, margin: '-50px' })
  const formRef = useRef(null)
  const formInView = useInView(formRef, { once: true, margin: '-50px' })
  const hoursRef = useRef(null)
  const hoursInView = useInView(hoursRef, { once: true, margin: '-50px' })

  return (
    <section id="contact" className="relative py-20 md:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-osb-neutral to-background pointer-events-none" />
      <div className="absolute inset-0 geo-grid opacity-30" />

      {/* Decorative blobs */}
      <div
        className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full opacity-[0.04] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #2A9DFF 0%, transparent 70%)' }}
      />
      <div
        className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full opacity-[0.04] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #1E65B5 0%, transparent 70%)' }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center mb-14 md:mb-20"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold gradient-text inline-flex items-center gap-3">
            <img src="/icon.png" alt="" className="w-8 h-8 md:w-10 md:h-10 shrink-0" />
            تواصل معنا
          </h2>
          <div className="mt-4 mx-auto w-24 h-1.5 rounded-full bg-gradient-to-l from-osb-royal to-osb-cyan" />
          <p className="mt-6 text-osb-navy/60 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            لأي استفسار أو طلب — نحن هنا للإجابة. اختر طريقة التواصل الأنسب لك وسنرد عليك في أقرب وقت.
          </p>
        </motion.div>

        {/* Contact Channels Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 mb-16 md:mb-20">
          {contactChannels.map((channel, i) => (
            <ContactCard key={channel.title} channel={channel} index={i} />
          ))}
        </div>

        {/* Form + Working Hours */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          {/* Form */}
          <motion.div
            ref={formRef}
            initial={{ opacity: 0, x: 40 }}
            animate={formInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-3"
          >
            <div className="mb-6">
              <h3 className="text-2xl md:text-3xl font-extrabold text-osb-navy inline-flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-gradient-to-bl from-osb-royal to-osb-cyan flex items-center justify-center">
                  <Send className="w-5 h-5 text-white" />
                </span>
                أرسل لنا رسالة
              </h3>
              <p className="mt-3 text-osb-navy/60 text-sm md:text-base leading-relaxed">
                املأ النموذج وسنتواصل معك خلال 24 ساعة عمل.
              </p>
            </div>
            <SimpleContactForm />
          </motion.div>

          {/* Working Hours + Map Placeholder */}
          <motion.div
            ref={hoursRef}
            initial={{ opacity: 0, x: -40 }}
            animate={hoursInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Working Hours Card */}
            <div className="rounded-[24px] glass-card gradient-border p-6 md:p-7">
              <h3 className="text-xl font-bold text-osb-navy mb-5 flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-osb-cyan/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-osb-cyan" />
                </span>
                أوقات العمل
              </h3>
              <ul className="space-y-3">
                {workingHours.map((item) => (
                  <li
                    key={item.day}
                    className="flex items-center justify-between text-sm border-b border-osb-navy/5 pb-2 last:border-0 last:pb-0"
                  >
                    <span className="font-semibold text-osb-navy">{item.day}</span>
                    <span
                      className={
                        item.time === 'إجازة'
                          ? 'text-osb-navy/40'
                          : 'text-osb-royal font-medium'
                      }
                    >
                      {item.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Action Card */}
            <div className="rounded-[24px] glass-card gradient-border p-6 md:p-7">
              <h3 className="text-xl font-bold text-osb-navy mb-3 flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-osb-cyan/10 flex items-center justify-center">
                  <Globe className="w-5 h-5 text-osb-cyan" />
                </span>
                استشارة سريعة
              </h3>
              <p className="text-sm text-osb-navy/60 leading-relaxed mb-5">
                احجز استشارتك المجانية الآن ودع فريقنا يساعدك في تشخيص فكرتك وتوجيهك للخطوات الصحيحة.
              </p>
              <a
                href="/consultation"
                className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-full bg-gradient-to-l from-osb-royal to-osb-cyan text-white font-semibold text-sm shadow-lg shadow-osb-cyan/20 animate-pulse-glow hover:shadow-xl transition-shadow duration-300"
              >
                احجز استشارتك المجانية
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
