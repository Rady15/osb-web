'use client'

import Header from '@/components/sections/Header'
import Footer from '@/components/sections/Footer'
import PageHero from '@/components/sections/PageHero'
import ContactSection from '@/components/sections/ContactSection'

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <PageHero
          title="تواصل معنا"
          subtitle="تواصل"
          description="نحن هنا للإجابة على استفساراتك. تواصل معنا عبر القنوات المتعددة وسنرد عليك في أقرب وقت ممكن."
          breadcrumbs={[
            { label: 'الرئيسية', href: '/' },
            { label: 'تواصل معنا', href: '/contact' },
          ]}
        />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
