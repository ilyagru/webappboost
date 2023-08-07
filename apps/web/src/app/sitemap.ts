import { MetadataRoute } from 'next'
import config from '@web/config'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: config.siteUrl,
      lastModified: new Date()
    }
  ]
}
