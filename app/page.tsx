import Header from '@/components/Header'
import Hero from '@/components/Hero'
import AboutSection from '@/components/AboutSection'
import Specialties from '@/components/Specialties'
import HelpSection from '@/components/HelpSection'
import LilacIntro from '@/components/LilacIntro'
import FAQs from '@/components/FAQs'
import OfficeSection from '@/components/OfficeSection'
import ProfessionalBackground from '@/components/ProfessionalBackground'
import CTASection from '@/components/CTASection'
import Footer from '@/components/Footer'
import AnimationInit from '@/components/AnimationInit'

export default function Home() {
  return (
    <main className="min-h-screen" id="page" role="main">
      <AnimationInit />
      <Header />
      <Hero />
      <AboutSection />
      <Specialties />
      <HelpSection />
      <LilacIntro />
      <FAQs />
      <OfficeSection />
      <ProfessionalBackground />
      <CTASection />
      <Footer />
    </main>
  )
}
