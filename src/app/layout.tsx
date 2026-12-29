import CleanAddress from '@/components/CleanAddress'
import { Providers } from '@/components/Providers'
import VisitTracker from '@/components/views/VisitTracker'
import { PROFILE } from '@/data/profile'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

const description = `${PROFILE.name} is an ML engineer and full-stack developer in Delhi, India. Work: BiDCNet (99.03% accuracy), KatterPrint, and Quicklywash.`

const SITE = 'https://www.lavudyaraja.in/'

const person = {
  '@type': 'Person',
  '@id': `${SITE}#person`,
  name: PROFILE.name,
  url: 'https://www.lavudyaraja.in',
  jobTitle: PROFILE.role,
  email: `mailto:${PROFILE.email}`,
  image: 'https://www.lavudyaraja.in/og.png',
  description,
  address: { '@type': 'PostalAddress', addressLocality: 'Delhi', addressCountry: 'IN' },
  knowsAbout: ['Machine learning', 'Deep learning', 'PyTorch', 'Next.js', 'TypeScript', 'Python', 'RAG', 'AI agents'],
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Central University of Haryana' },
  sameAs: [PROFILE.github, PROFILE.linkedin, PROFILE.youtube, PROFILE.upwork],
}

const siteSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    person,
    { '@type': 'WebSite', '@id': `${SITE}#website`, url: SITE, name: PROFILE.name, description, inLanguage: 'en', publisher: { '@id': `${SITE}#person` } },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL('https://www.lavudyaraja.in'),
  title: { default: `${PROFILE.name} | ML Engineer & Full-Stack Developer`, template: `%s | ${PROFILE.name}` },
  description,
  // Each page points to its own address on www, the host the site redirects to.
  alternates: { canonical: './' },
  // Title and description come from each page.
  openGraph: {
    url: './',
    siteName: PROFILE.name,
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Rajaram. I train the model, then build the product around it.' }],
  },
  // The code from Google Search Console (HTML tag method), set in Vercel.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  twitter: { card: 'summary_large_image' },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }} />
        <Providers>
          {children}
        </Providers>
        <VisitTracker />
        <CleanAddress />
      </body>
    </html>
  )
}
