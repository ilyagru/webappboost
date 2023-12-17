import { MetadataRoute } from 'next'
import config from '@web-basic/config'
import sanityClient from '@web-basic/lib/cms'

// Learn more: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const postSlugs = await sanityClient.fetchAllBlogPostSlugs()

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
    // Dynamically add post links to the sitemap.
    ...postSlugs.map((slug) => ({
      url: new URL(`/blog/${slug}`, config.siteUrl).toString(),
      lastModified: new Date(),
      priority: 0.9
    })),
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
