import { PROJECT_PAGES } from '@/data/caseStudies'
import type { MetadataRoute } from 'next'

const BASE = 'https://www.lavudyaraja.in'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['/', '/projects/', ...PROJECT_PAGES.map(page => page.href), '/certifications/', '/hireme/']
  return pages.map(path => ({ url: BASE + path }))
}
