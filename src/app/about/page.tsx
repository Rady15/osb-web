'use client'

import Header from '@/components/sections/Header'
import Footer from '@/components/sections/Footer'
import PageHero from '@/components/sections/PageHero'
import AboutSection from '@/components/sections/AboutSection'

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <PageHero
          title="من نحن"
          subtitle="نحن"
          description="شركة سعودية متخصصة في تقديم حلول الأعمال المتكاملة. نساعد رواد الأعمال والمستثمرين على بناء أعمالهم بطريقة صحيحة ومدروسة من البداية وحتى التشغيل والتوسع."
          breadcrumbs={[
            { label: 'الرئيسية', href: '/' },
            { label: 'من نحن', href: '/about' },
          ]}
        />
        <AboutSection />
      </main>
      <Footer />
    </div>
  )
}
