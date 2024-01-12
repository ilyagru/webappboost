import config from '@product/config'
import { MetadataRoute } from 'next'

// Learn more: https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt
// Validate robots.txt: https://support.google.com/webmasters/answer/6062598?hl=en

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/thank-you']
    },
    sitemap: new URL(`/sitemap.xml`, config.siteUrl).toString()
  }
}
