import { HeroSection } from '@/components/sections/hero-section'
import { AboutSection } from '@/components/sections/about-section'
import { ConciergerieSection } from '@/components/sections/conciergerie-section'
import { ITSolutionsSection } from '@/components/sections/it-solutions-section'
import { TestimonialsSection } from '@/components/sections/testimonials-section'
import { ContactSection } from '@/components/sections/contact-section'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <AboutSection />
      <ITSolutionsSection />
      <ConciergerieSection />
      <TestimonialsSection />
      <ContactSection />
    </div>
  )
}
