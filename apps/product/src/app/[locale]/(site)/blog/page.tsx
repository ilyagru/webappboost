import { H1, H2 } from '@webappboost/ui'
import config from '@product/config'
import { Metadata } from 'next'
import { Link, setRequestLocale } from '@product/lib/intl'
import sanityClient from '@product/lib/cms'
import CmsImage from '@product/components/cms-image'

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'In our blog, we examine the software development obstacles often encountered by startups in detail.',
  alternates: {
    canonical: new URL('/blog', config.siteUrl)
  }
}

type BlogPageProps = {
  params: { locale: string }
}

export default async function BlogPage({ params: { locale } }: BlogPageProps) {
  setRequestLocale(locale)

  const posts = await sanityClient.fetchBlogPosts()

  return (
    <div className="bg-background px-safe pb-6 sm:pb-8 lg:pb-12">
      <div className="mx-auto max-w-screen-lg px-4 md:px-8">
        <section>
          <H1 className="text-foreground mb-4 text-3xl md:mb-6 lg:text-5xl">
            Blog
          </H1>

          <p className="text-muted-foreground mb-8 md:text-lg">
            In our blog, we examine the software development obstacles often
            encountered by startups in detail. From navigating tech stack
            decisions to optimizing resource allocation, discover practical tips
            to empower startups in the competitive tech environment.
          </p>

          <div className="grid gap-2 sm:grid-cols-1 md:grid-cols-2 md:gap-6 xl:gap-8">
            {posts.map((post, index) => {
              const postHref = `/blog/${post.slug.current}`

              return (
                <article
                  key={post.id}
                  className="bg-background flex flex-col overflow-hidden rounded-lg border"
                >
                  <Link
                    href={postHref}
                    className="bg-muted group relative block h-48 overflow-hidden md:h-64"
                  >
                    {post.cover && (
                      <CmsImage
                        source={post.cover}
                        alt={post.title}
                        priority={index <= 1}
                        className="absolute inset-0 h-full w-full object-contain object-center transition duration-200 group-hover:scale-110 dark:bg-gray-200"
                      />
                    )}
                  </Link>
                  <div className="flex flex-1 flex-col p-4 sm:p-6">
                    <H2 className="text-foreground mb-2 text-lg font-semibold">
                      <Link href={postHref}>{post.title}</Link>
                    </H2>
                    <p className="text-secondary-foreground mb-4">
                      {post.summary}
                    </p>
                    <div className="mt-auto flex items-end justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-muted-foreground block text-sm">
                          {post.publishedAt}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      </div>
    </div>
  )
}
