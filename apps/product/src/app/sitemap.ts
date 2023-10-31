import { MetadataRoute } from 'next'
import config from '@product/config'

// Learn more: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: new URL('/', config.siteUrl).toString(),
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1
    },
    {
      url: new URL('/blog', config.siteUrl).toString(),
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9
    },
    {
      url: new URL('/privacy-policy', config.siteUrl).toString(),
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5
    },
    {
      url: new URL('/terms-of-service', config.siteUrl).toString(),
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5
    }
  ]
}
