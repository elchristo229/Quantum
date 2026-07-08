'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import HeroSection from '@/components/HeroSection'
import AboutSection from '@/components/AboutSection'
import ServicesSection from '@/components/ServicesSection'
import PortfolioSection from '@/components/PortfolioSection'
import TeamSection from '@/components/TeamSection'
import PricingSection from '@/components/PricingSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import FAQSection from '@/components/FAQSection'
import BlogSection from '@/components/BlogSection'
import ContactSection from '@/components/ContactSection'
import NewsletterSection from '@/components/NewsletterSection'
import ClientsCarousel from '@/components/ClientsCarousel'
import WhyUsSection from '@/components/WhyUsSection'
import SkillsSection from '@/components/SkillsSection'
import CallToAction from '@/components/CallToAction'
import ClientSpaceBar from '@/components/ClientSpaceBar'
import ScrollToTop from '@/components/ScrollToTop'

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <Header isScrolled={isScrolled} />
      <ClientSpaceBar />
      <main>
        <HeroSection />
        <ClientsCarousel />
        <AboutSection />
        <WhyUsSection />
        <SkillsSection />
        <ServicesSection />
        <CallToAction />
        <PortfolioSection />
        <TeamSection />
        <PricingSection />
        <TestimonialsSection />
        <FAQSection />
        <BlogSection />
        <ContactSection />
        <NewsletterSection />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}