'use client'

import Header from '@/components/sections/Header'
import Footer from '@/components/sections/Footer'
import PageHero from '@/components/sections/PageHero'
import ConsultationForm from '@/components/sections/ConsultationForm'

export default function ConsultationPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <PageHero
          title="احجز استشارتك المجانية"
          subtitle="المجانية"
          description="نجلس معك، نفهم وضعك، ونخبرك بصدق ما الذي تحتاجه — وما لا تحتاجه. بدون التزام. بدون ضغط. بدون تكلفة."
          breadcrumbs={[
            { label: 'الرئيسية', href: '/' },
            { label: 'استشارة مجانية', href: '/consultation' },
          ]}
        />
        <ConsultationForm />
      </main>
      <Footer />
    </div>
  )
}
