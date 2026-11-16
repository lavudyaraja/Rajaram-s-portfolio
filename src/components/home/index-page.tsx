'use client'

import Hero from '@/components/home/hero/Hero'
import AboutPreview from '@/components/home/about/AboutPreview'
import CombinedSkills from '@/components/home/skills/CombinedSkills'
import ProjectsSection from '@/components/home/projects/ProjectsSection'
import BlogSection from '@/components/home/blog/BlogSection'
import CertificationSectionPage from '@/components/home/certifications/CertificationSection'
import Education from '@/components/home/education/Education'
import ContactCTA from '@/components/home/contact/ContactCTA'
import Experience from '@/components/home/experience/Experience'
import Footer from '@/components/layout/footer';
import Chatbot from '@/components/home/chatbot/Chatbot';
import BottomNav from '@/components/layout/BottomNav';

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
