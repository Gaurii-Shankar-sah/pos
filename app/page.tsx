// app/page.tsx
import Hero from '@/components/Hero'
import FeaturesGrid from '@/components/FeaturesGrid'
import BusinessSolutions from '@/components/BusinessSolutions'
import HowItWorks from '@/components/HowItWorks'
import MockupShowcase from '@/components/MockupShowcase'
import Pricing from '@/components/Pricing'
import TestimonialsCarousel from '@/components/TestimonialsCarousel'
import FAQAccordion from '@/components/FAQAccordion'
import ContactForm from '@/components/ContactForm'

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturesGrid />
      <BusinessSolutions />
      <HowItWorks />
      <MockupShowcase />
      <Pricing />
      <TestimonialsCarousel />
      <FAQAccordion />
      <ContactForm />
    </>
  )
}