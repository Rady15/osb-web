'use client'

import Header from '@/components/sections/Header'
import Footer from '@/components/sections/Footer'
import PageHero from '@/components/sections/PageHero'
import CustomerJourney from '@/components/sections/CustomerJourney'

export default function HowWeWorkPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <PageHero
          title="رحلتك معنا"
          subtitle="رحلتك"
          description="من الفكرة إلى التشغيل — تعرّف على المراحل التي نمرّ بها معك خطوة بخطوة، وكيف نضمن لك تجربة واضحة ومتكاملة."
          breadcrumbs={[
            { label: 'الرئيسية', href: '/' },
            { label: 'كيف نعمل', href: '/how-we-work' },
          ]}
        />
        <CustomerJourney />
      </main>
      <Footer />
    </div>
  )
}
