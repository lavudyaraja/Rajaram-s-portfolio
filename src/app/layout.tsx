import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/Providers'
import { PROFILE } from '@/data/profile'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://www.lavudyaraja.in'),
  title: { default: `${PROFILE.name} | ML Engineer & Full-Stack Developer`, template: `%s | ${PROFILE.name}` },
  description: PROFILE.summary,
  openGraph: {
    title: `${PROFILE.name} | ML Engineer & Full-Stack Developer`,
    description: PROFILE.summary,
    url: 'https://www.lavudyaraja.in',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
