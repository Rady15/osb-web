'use client'

import Header from '@/components/sections/Header'
import Hero from '@/components/sections/Hero'
import TrustBar from '@/components/sections/TrustBar'
import ProblemSection from '@/components/sections/ProblemSection'
import ValueProposition from '@/components/sections/ValueProposition'
import AboutSection from '@/components/sections/AboutSection'
import ServicesSection from '@/components/sections/ServicesSection'
import CustomerJourney from '@/components/sections/CustomerJourney'
import ConsultationForm from '@/components/sections/ConsultationForm'
import Footer from '@/components/sections/Footer'
import AdminPanel from '@/components/sections/AdminPanel'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <TrustBar />
        <ProblemSection />
        <ValueProposition />
        <AboutSection />
        <ServicesSection />
        <CustomerJourney />
        <ConsultationForm />
      </main>
      <Footer />
      <AdminPanel />
    </div>
  )
}
