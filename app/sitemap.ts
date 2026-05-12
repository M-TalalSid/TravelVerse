import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://travelverse.app'

  // Static pages
  const staticPages = [
    '',
    '/about',
    '/features',
    '/pricing',
    '/blog',
    '/contact',
    '/communities',
    '/discover',
    '/leaderboard',
    '/help',
    '/privacy',
    '/terms',
    '/status',
    '/updates',
    '/achievements',
  ]

  const routes: MetadataRoute.Sitemap = staticPages.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1 : route === '/features' || route === '/about' ? 0.9 : 0.7,
  }))

  return routes
}
