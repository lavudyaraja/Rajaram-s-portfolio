'use client'

import AboutPreview from '@/components/home/about/AboutPreview'
import CertificationSectionPage from '@/components/home/certifications/CertificationSection'
import Chatbot from '@/components/home/chatbot/Chatbot'
import ContactCTA from '@/components/home/contact/ContactCTA'
import Education from '@/components/home/education/Education'
import Experience from '@/components/home/experience/Experience'
import MotionLayer from '@/components/MotionLayer'
import Hero from '@/components/home/hero/Hero'
import ProjectsSection from '@/components/home/projects/ProjectsSection'
import CombinedSkills from '@/components/home/skills/CombinedSkills'
import TokenLoomSection from '@/components/home/tokenloom/TokenLoomSection'
import BottomNav from '@/components/layout/BottomNav'
import Footer from '@/components/layout/footer'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <main className="pt-0">
        <Hero />
        <ProjectsSection />
        <Experience />
        <AboutPreview />
        <CombinedSkills />
        <TokenLoomSection />
        <Education />
        <CertificationSectionPage />
        <ContactCTA />
      </main>
      <MotionLayer />
      <Footer />
      <BottomNav />
      <Chatbot />
    </div>
  );
}
