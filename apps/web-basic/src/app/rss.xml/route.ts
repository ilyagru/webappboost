import Rss from 'rss'
import config from '@web-basic/config'
import sanityClient from '@web-basic/lib/cms'

// Validate RSS feed: https://validator.w3.org/feed/

export async function GET() {
  const posts = await sanityClient.fetchBlogPosts()

  const feed = new Rss({
    title: config.appName,
    description: config.description,
    feed_url: new URL('/rss.xml', config.siteUrl).toString(),
    site_url: config.siteUrl,
    language: config.locale
  })

  // Dynamically add posts to RSS feed.
  posts.forEach((post) => {
    feed.item({
      title: post.title,
      description: post.summary,
      url: new URL(`/blog/${post.slug.current}`, config.siteUrl).toString(),
      guid: post.slug.current,
      date: post.publishedAt
    })
  })

  return new Response(feed.xml(), {
    headers: {
      'Content-Type': 'application/xml'
    }
  })
}
