'use client'

import AboutPreview from '@/components/home/about/AboutPreview'
import BlogSection from '@/components/home/blog/BlogSection'
import CertificationSectionPage from '@/components/home/certifications/CertificationSection'
import Chatbot from '@/components/home/chatbot/Chatbot'
import ContactCTA from '@/components/home/contact/ContactCTA'
import Education from '@/components/home/education/Education'
import Experience from '@/components/home/experience/Experience'
import Hero from '@/components/home/hero/Hero'
import ProjectsSection from '@/components/home/projects/ProjectsSection'
import CombinedSkills from '@/components/home/skills/CombinedSkills'
import BottomNav from '@/components/layout/BottomNav'
import Footer from '@/components/layout/footer'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <main className="pt-0">
        <Hero />
        <AboutPreview />
        <Experience />
        <Education />
        <CombinedSkills />
        <ProjectsSection />
        <BlogSection />
        <CertificationSectionPage />
        <ContactCTA />
      </main>
      <Footer />
      <BottomNav />
      <Chatbot />
    </div>
  );
}
