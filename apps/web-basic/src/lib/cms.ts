import { createClient } from 'next-sanity'
import { Post } from '@webappboost/cms'

// Learn more about Sanity Client: https://www.sanity.io/docs/js-client
// Learn more about next-sanity: https://github.com/sanity-io/next-sanity

/**
 * Client to query data from CMS.
 */
class SanityClient {
  client = createClient({
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
    token: process.env.SANITY_API_READ_TOKEN,
    // Learn more: https://www.sanity.io/docs/api-versioning
    apiVersion: '2023-11-04',
    // If you're using ISR or only static generation at build time then you can set this to `false` to guarantee no stale content.
    useCdn: false,
    // Query only published documents.
    perspective: 'published'
  })

  /**
   * Fetch posts from Sanity.
   */
  fetchBlogPosts(range: string = '[0..15]') {
    return this.client.fetch<Post[]>(`
      *[_type == "post"] | order(publishedAt desc) ${range} {
        'id': _id,
        slug,
        title,
        summary,
        publishedAt,
        cover {
          ...,
          'metadata': asset->metadata {
            lqip
          }
        }
      }
    `)
  }

  /**
   * Fetch post by slug from Sanity.
   */
  fetchBlogPostBySlug(slug: string) {
    return this.client.fetch<Post>(
      `
      *[_type == "post" && slug.current == $slug] | order(_updatedAt desc) [0] {
        'id': _id,
        slug,
        title,
        summary,
        publishedAt,
        cover,
        keywords,
        content[] {
          ...,
          markDefs[] {
            ...,
            _type == "internalLink" => {
              "referredType": @.reference->_type,
              "slug": @.reference->slug
            }
          }
        }
      }
    `,
      { slug }
    )
  }

  /**
   * Fetch slugs of all posts from Sanity.
   */
  fetchAllBlogPostSlugs() {
    return this.client.fetch<string[]>(`
      *[_type == "post" && defined(slug.current)][].slug.current
    `)
  }
}

const sanityClient = new SanityClient()

export default sanityClient
