import { Providers } from '@/components/Providers'
import { PROFILE } from '@/data/profile'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

const description = `${PROFILE.name} builds machine learning models and the products around them: KatterPrint, TokenLoom, and TomatoGuard AI. Works with PyTorch, Next.js, and Razorpay. Based in India, open to roles and freelance projects.`

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: PROFILE.name,
  url: 'https://www.lavudyaraja.in',
  jobTitle: PROFILE.role,
  email: `mailto:${PROFILE.email}`,
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Central University of Haryana' },
  sameAs: [PROFILE.github, PROFILE.linkedin, PROFILE.youtube, PROFILE.upwork],
}

export const metadata: Metadata = {
  metadataBase: new URL('https://www.lavudyaraja.in'),
  title: { default: `${PROFILE.name} | ML Engineer & Full-Stack Developer`, template: `%s | ${PROFILE.name}` },
  description,
  openGraph: {
    title: `${PROFILE.name} | ML Engineer & Full-Stack Developer`,
    description,
    url: 'https://www.lavudyaraja.in',
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Rajaram. I train the model, then build the product around it.' }],
  },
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
