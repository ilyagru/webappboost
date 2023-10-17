import config from '@web/config'
import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/']
    },
    sitemap: new URL(`/sitemap.xml`, config.siteUrl).toString()
  }
}
