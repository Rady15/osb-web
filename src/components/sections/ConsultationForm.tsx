'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import emailjs from '@emailjs/browser'
import { Loader2, CheckCircle2, ShieldCheck, Hand, Banknote } from 'lucide-react'
import confetti from 'canvas-confetti'

const consultationSchema = z.object({
  name: z.string().min(2, 'الاسم مطلوب'),
  phone: z.string().min(8, 'رقم الجوال مطلوب'),
  email: z.string().email('البريد الإلكتروني غير صالح'),
  businessType: z.string().optional(),
})

type ConsultationFormData = z.infer<typeof consultationSchema>

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

const trustIndicators = [
  { icon: ShieldCheck, text: 'بدون التزام' },
  { icon: Hand, text: 'بدون ضغط' },
  { icon: Banknote, text: 'بدون تكلفة' },
]

export default function ConsultationForm() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ConsultationFormData>({
    resolver: zodResolver(consultationSchema),
  })

  const fireConfetti = () => {
    const duration = 3000
    const end = Date.now() + duration

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: ['#1E65B5', '#2A9DFF', '#59B2FF'],
      })
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: ['#1E65B5', '#2A9DFF', '#59B2FF'],
      })

      if (Date.now() < end) {
        requestAnimationFrame(frame)
      }
    }
    frame()
  }

  const onSubmit = async (data: ConsultationFormData) => {
    setIsSubmitting(true)
    try {
      const response = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        emailjs.send(
          process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
          process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
          {
            name: data.name,
            phone: data.phone,
            email: data.email,
            businessType: data.businessType || '—',
          },
          process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
        )
        fireConfetti()
        setIsSubmitted(true)
      }
    } catch {
      // Error handled silently — user can retry
    } finally {
      setIsSubmitting(false)
    }
  }

  const formFields = [
    {
      id: 'name' as const,
      label: 'الاسم الكامل',
      type: 'text',
      isTextarea: false,
    },
    {
      id: 'phone' as const,
      label: 'رقم الجوال / واتساب',
      type: 'tel',
      isTextarea: false,
    },
    {
      id: 'email' as const,
      label: 'البريد الإلكتروني',
      type: 'email',
      isTextarea: false,
    },
    {
      id: 'businessType' as const,
      label: 'طبيعة نشاطك أو فكرتك',
      type: 'text',
      isTextarea: true,
    },
  ]

  return (
    <section id="consultation" className="relative py-20 md:py-28 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 geo-grid opacity-50" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-osb-cyan/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-osb-royal/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Text content (RTL: appears on right visually) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="space-y-6 text-center lg:text-right"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight inline-flex items-center gap-3">
              <img src="/icon.png" alt="" className="w-8 h-8 md:w-10 md:h-10 shrink-0" />
              <span className="gradient-text">احجز استشارتك المجانية</span>
            </h2>

            <p className="text-xl md:text-2xl font-bold text-osb-navy">
              استشارة تغير مسار مشروعك.
            </p>

            <p className="text-base md:text-lg text-osb-navy/70 leading-relaxed max-w-lg mx-auto lg:mx-0 lg:mr-0">
              نجلس معك، نفهم وضعك، ونخبرك بصدق ما الذي تحتاجه — وما لا تحتاجه. بدون التزام. بدون ضغط. بدون تكلفة.
            </p>

            {/* Trust indicators */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-6 pt-4">
              {trustIndicators.map((item, i) => (
                <motion.div
                  key={item.text}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
                  className="flex items-center gap-2 text-sm font-semibold text-osb-royal"
                >
                  <item.icon className="w-5 h-5 text-osb-cyan" />
                  {item.text}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right side - Form (RTL: appears on left visually) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
          >
            <div className="relative glass-card backdrop-blur-md rounded-[32px] gradient-border p-8 md:p-10">
              {!isSubmitted ? (
                <motion.form
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-6"
                >
                  {formFields.map((field) => (
                    <motion.div
                      key={field.id}
                      variants={itemVariants}
                      className="floating-label-group"
                    >
                      {field.isTextarea ? (
                        <textarea
                          id={field.id}
                          {...register(field.id)}
                          placeholder=" "
                          rows={3}
                          className={`peer w-full rounded-2xl border bg-white/60 backdrop-blur-sm px-5 pt-6 pb-3 text-sm text-osb-navy outline-none transition-all duration-300 placeholder-shown:pt-5 placeholder-shown:pb-4 focus:ring-2 focus:ring-osb-cyan/40 focus:border-osb-cyan/40 resize-none ${
                            errors[field.id]
                              ? 'border-red-400 focus:ring-red-400/30'
                              : 'border-osb-cyan/10'
                          }`}
                        />
                      ) : (
                        <input
                          id={field.id}
                          type={field.type}
                          {...register(field.id)}
                          placeholder=" "
                          className={`peer w-full rounded-2xl border bg-white/60 backdrop-blur-sm px-5 pt-6 pb-3 text-sm text-osb-navy outline-none transition-all duration-300 placeholder-shown:pt-5 placeholder-shown:pb-4 focus:ring-2 focus:ring-osb-cyan/40 focus:border-osb-cyan/40 ${
                            errors[field.id]
                              ? 'border-red-400 focus:ring-red-400/30'
                              : 'border-osb-cyan/10'
                          }`}
                        />
                      )}
                      <label
                        htmlFor={field.id}
                        className="absolute top-5 right-5 text-sm text-osb-navy/50 transition-all duration-300 pointer-events-none peer-focus:translate-y-[-1.75rem] peer-focus:scale-[0.85] peer-focus:text-osb-cyan peer-[:not(:placeholder-shown)]:translate-y-[-1.75rem] peer-[:not(:placeholder-shown)]:scale-[0.85] peer-[:not(:placeholder-shown)]:text-osb-cyan origin-right"
                      >
                        {field.label}
                      </label>
                      {errors[field.id] && (
                        <p className="mt-1.5 text-xs text-red-500 font-medium">
                          {errors[field.id]?.message}
                        </p>
                      )}
                    </motion.div>
                  ))}

                  <motion.div variants={itemVariants}>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="relative w-full py-4 rounded-full bg-gradient-to-l from-[#06182C] via-[#1E65B5] to-[#2A9DFF] text-white font-bold text-lg shadow-lg shadow-osb-cyan/20 animate-pulse-glow hover:shadow-xl hover:shadow-osb-cyan/30 transition-shadow duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center justify-center gap-2">
                          <Loader2 className="w-5 h-5 animate-spin" />
                          جاري الإرسال...
                        </span>
                      ) : (
                        'احجز الاستشارة'
                      )}
                    </button>
                  </motion.div>
                </motion.form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="flex flex-col items-center justify-center py-10 text-center space-y-5"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{
                      type: 'spring',
                      stiffness: 200,
                      damping: 12,
                      delay: 0.2,
                    }}
                  >
                    <CheckCircle2 className="w-20 h-20 text-osb-cyan" />
                  </motion.div>
                  <h3 className="text-2xl md:text-3xl font-extrabold gradient-text">
                    تم الحجز بنجاح!
                  </h3>
                  <p className="text-osb-navy/70 text-base max-w-sm">
                    شكراً لك! سنتواصل معك قريباً لتأكيد موعد استشارتك المجانية.
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
