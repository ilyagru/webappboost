import { MetadataRoute } from 'next'
import config from '@web/config'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: new URL('/', config.siteUrl).toString(),
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1
    }
  ]
}
