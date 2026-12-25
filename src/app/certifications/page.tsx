import CertificationSectionPage from '@/components/home/certifications/CertificationSection'

export const metadata = { title: "Certifications", description: "Certificates Rajaram Lavudya earned from HackerRank and Udemy, each with a link to verify it." }

export default function Certifications() {
  return <main><h1 className="sr-only">Certifications</h1><CertificationSectionPage /></main>
}
