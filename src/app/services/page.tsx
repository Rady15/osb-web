'use client'

import Header from '@/components/sections/Header'
import Footer from '@/components/sections/Footer'
import PageHero from '@/components/sections/PageHero'
import ServicesSection from '@/components/sections/ServicesSection'

export default function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <PageHero
          title="خدماتنا"
          subtitle="خدماتنا"
          description="نبدأ دائماً بفهم احتياجك الحقيقي — ثم نقدم لك بالضبط ما تحتاجه. لا تكاليف زائدة. لا خدمات لا تحتاجها."
          breadcrumbs={[
            { label: 'الرئيسية', href: '/' },
            { label: 'خدماتنا', href: '/services' },
          ]}
        />
        <ServicesSection />
      </main>
      <Footer />
    </div>
  )
}
