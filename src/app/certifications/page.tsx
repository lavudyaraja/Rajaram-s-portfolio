import CertificationSectionPage from '@/components/home/certifications/CertificationSection'

export const metadata = { title: "Developer certifications", description: "Certificates Rajaram Lavudya earned from HackerRank and Udemy in React, JavaScript, Python, and machine learning, each with a link to verify it." }

export default function Certifications() {
  return <main><h1 className="sr-only">Certifications</h1><CertificationSectionPage /></main>
}
