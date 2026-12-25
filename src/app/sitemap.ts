import { POSTS } from '@/data/blog'
import type { MetadataRoute } from 'next'

const BASE = 'https://www.lavudyaraja.in'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['/', '/projects/', '/projects/katterprint/', '/blog/', '/certifications/', '/hireme/']
  return [...pages, ...POSTS.map(post => `/blog/${post.id}/`)].map(path => ({ url: BASE + path }))
}
