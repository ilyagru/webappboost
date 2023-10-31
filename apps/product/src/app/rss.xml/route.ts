import Rss from 'rss'
import config from '@product/config'

// Validate RSS feed: https://validator.w3.org/feed/

export async function GET() {
  const feed = new Rss({
    title: config.appName,
    description: config.description,
    feed_url: new URL('/rss.xml', config.siteUrl).toString(),
    site_url: config.siteUrl,
    language: config.lang
  })

  return new Response(feed.xml(), {
    headers: {
      'Content-Type': 'application/xml'
    }
  })
}
