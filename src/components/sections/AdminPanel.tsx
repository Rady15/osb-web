'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ClipboardList,
  X,
  RefreshCw,
  User,
  Phone,
  Mail,
  Briefcase,
  Calendar,
  ChevronDown,
  Inbox,
  Loader2,
} from 'lucide-react'

interface Consultation {
  id: string
  name: string
  phone: string
  email: string
  businessType: string | null
  createdAt: string
}

function formatDate(dateStr: string) {
  const date = new Date(dateStr)
  return new Intl.DateTimeFormat('ar-SA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

function RequestCard({ consultation, index }: { consultation: Consultation; index: number }) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className="rounded-[20px] glass-card border border-osb-cyan/10 overflow-hidden transition-all duration-300 hover:border-osb-cyan/25"
    >
      {/* Header row - always visible */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center gap-3 p-4 text-right hover:bg-osb-cyan/[0.03] transition-colors"
      >
        <div className="w-10 h-10 rounded-full bg-gradient-to-bl from-osb-royal to-osb-cyan flex items-center justify-center text-white font-bold text-sm shrink-0">
          {consultation.name.charAt(0)}
        </div>
        <div className="flex-1 min-w-0 text-right">
          <p className="font-bold text-osb-navy text-sm truncate">{consultation.name}</p>
          <p className="text-xs text-osb-navy/50 truncate" dir="ltr">{consultation.phone}</p>
        </div>
        <div className="text-xs text-osb-navy/40 shrink-0 hidden sm:block">
          {formatDate(consultation.createdAt)}
        </div>
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0"
        >
          <ChevronDown className="w-4 h-4 text-osb-navy/30" />
        </motion.div>
      </button>

      {/* Expanded details */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 pt-1 border-t border-osb-cyan/5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                {/* Name */}
                <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-osb-cyan/[0.04]">
                  <User className="w-4 h-4 text-osb-cyan shrink-0" />
                  <div>
                    <p className="text-[10px] text-osb-navy/40 font-medium">الاسم</p>
                    <p className="text-xs font-semibold text-osb-navy">{consultation.name}</p>
                  </div>
                </div>
                {/* Phone */}
                <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-osb-cyan/[0.04]">
                  <Phone className="w-4 h-4 text-osb-royal shrink-0" />
                  <div>
                    <p className="text-[10px] text-osb-navy/40 font-medium">الجوال</p>
                    <p className="text-xs font-semibold text-osb-navy" dir="ltr">{consultation.phone}</p>
                  </div>
                </div>
                {/* Email */}
                <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-osb-cyan/[0.04]">
                  <Mail className="w-4 h-4 text-osb-cyan shrink-0" />
                  <div>
                    <p className="text-[10px] text-osb-navy/40 font-medium">البريد</p>
                    <p className="text-xs font-semibold text-osb-navy truncate" dir="ltr">{consultation.email}</p>
                  </div>
                </div>
                {/* Business Type */}
                <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-osb-cyan/[0.04]">
                  <Briefcase className="w-4 h-4 text-osb-royal shrink-0" />
                  <div>
                    <p className="text-[10px] text-osb-navy/40 font-medium">طبيعة النشاط</p>
                    <p className="text-xs font-semibold text-osb-navy">{consultation.businessType || '—'}</p>
                  </div>
                </div>
                {/* Date */}
                <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-osb-cyan/[0.04] sm:col-span-2">
                  <Calendar className="w-4 h-4 text-osb-cyan shrink-0" />
                  <div>
                    <p className="text-[10px] text-osb-navy/40 font-medium">تاريخ الطلب</p>
                    <p className="text-xs font-semibold text-osb-navy">{formatDate(consultation.createdAt)}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function AdminPanel() {
  const [isOpen, setIsOpen] = useState(false)
  const [consultations, setConsultations] = useState<Consultation[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchConsultations = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/consultation')
      if (!res.ok) throw new Error('فشل في جلب البيانات')
      const json = await res.json()
      setConsultations(json.data || [])
    } catch {
      setError('حدث خطأ أثناء تحميل الطلبات')
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    if (isOpen) {
      fetchConsultations()
    }
  }, [isOpen, fetchConsultations])

  return (
    <>
      {/* Floating Admin Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-6 z-50 w-14 h-14 rounded-full bg-gradient-to-bl from-osb-royal to-osb-cyan text-white shadow-xl shadow-osb-cyan/30 flex items-center justify-center hover:shadow-2xl hover:shadow-osb-cyan/40 transition-shadow duration-300 animate-pulse-glow"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        aria-label="لوحة الطلبات"
      >
        <ClipboardList className="w-6 h-6" />
      </motion.button>

      {/* Badge count */}
      {consultations.length > 0 && !isOpen && (
        <div className="fixed bottom-[4.5rem] left-[2.8rem] z-50 w-6 h-6 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center shadow-lg">
          {consultations.length}
        </div>
      )}

      {/* Full-screen overlay panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="absolute top-0 left-0 bottom-0 w-full max-w-lg bg-osb-neutral shadow-2xl overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Panel Header */}
              <div className="sticky top-0 z-10 bg-osb-neutral/90 backdrop-blur-md border-b border-osb-cyan/10 px-6 py-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-bl from-osb-royal to-osb-cyan flex items-center justify-center text-white">
                      <ClipboardList className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-lg font-extrabold text-osb-navy">طلبات الاستشارة</h2>
                      <p className="text-xs text-osb-navy/50">
                        {consultations.length > 0
                          ? `${consultations.length} طلب`
                          : 'لا توجد طلبات بعد'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={fetchConsultations}
                      disabled={isLoading}
                      className="p-2 rounded-xl text-osb-navy/50 hover:text-osb-cyan hover:bg-osb-cyan/5 transition-colors disabled:opacity-50"
                      aria-label="تحديث"
                    >
                      <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                    </button>
                    <button
                      onClick={() => setIsOpen(false)}
                      className="p-2 rounded-xl text-osb-navy/50 hover:text-red-500 hover:bg-red-50 transition-colors"
                      aria-label="إغلاق"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Panel Content */}
              <div className="p-6">
                {isLoading ? (
                  <div className="flex flex-col items-center justify-center py-20 gap-3">
                    <Loader2 className="w-8 h-8 text-osb-cyan animate-spin" />
                    <p className="text-sm text-osb-navy/50">جاري تحميل الطلبات...</p>
                  </div>
                ) : error ? (
                  <div className="flex flex-col items-center justify-center py-20 gap-3">
                    <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center">
                      <X className="w-6 h-6 text-red-500" />
                    </div>
                    <p className="text-sm text-red-500 font-medium">{error}</p>
                    <button
                      onClick={fetchConsultations}
                      className="text-xs text-osb-cyan hover:underline"
                    >
                      حاول مرة أخرى
                    </button>
                  </div>
                ) : consultations.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 gap-4">
                    <div className="w-16 h-16 rounded-full bg-osb-cyan/5 flex items-center justify-center">
                      <Inbox className="w-8 h-8 text-osb-cyan/40" />
                    </div>
                    <div className="text-center">
                      <p className="font-bold text-osb-navy text-base">لا توجد طلبات بعد</p>
                      <p className="text-xs text-osb-navy/40 mt-1">
                        ستظهر هنا طلبات الاستشارة المجانية عند تقديمها
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {consultations.map((c, i) => (
                      <RequestCard key={c.id} consultation={c} index={i} />
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
