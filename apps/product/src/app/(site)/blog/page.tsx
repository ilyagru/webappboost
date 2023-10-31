import { H1, H2 } from '@webappboost/ui'
import config from '@product/config'
import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Our blog takes a deep dive into the software development challenges that startups confront.',
  alternates: {
    canonical: new URL('/blog', config.siteUrl)
  }
}

const posts = [
  {
    id: 0,
    slug: 'new-trends-in-tech',
    title: 'New Trends in Tech',
    summary:
      'This is a section of some simple filler text, also known as placeholder text. It shares some characteristics of a real written text.',
    publishedAt: ' July 19, 2023',
    imageUrl: '/larry-idea.svg'
  },
  {
    id: 1,
    slug: 'latest-software-in-startup',
    title: 'Latest Software Used in Start-ups',
    summary:
      'This is a section of some simple filler text, also known as placeholder text. It shares some characteristics of a real written text.',
    publishedAt: 'October 10, 2023',
    imageUrl: '/larry-hi.svg'
  },
  {
    id: 2,
    slug: 'how-to-set-up-a-nextjs-project',
    title: 'How to set up a Next.js project',
    summary:
      'This is a section of some simple filler text, also known as placeholder text. It shares some characteristics of a real written text.',
    publishedAt: 'March 7, 2022',
    imageUrl: '/larry-chat.svg'
  },
  {
    id: 3,
    slug: 'how-to-launch-a-saas',
    title: 'How to Launch a Saas',
    summary:
      'This is a section of some simple filler text, also known as placeholder text. It shares some characteristics of a real written text.',
    publishedAt: 'December 18, 2021',
    imageUrl: '/larry-shopping.svg'
  }
]

export default function BlogPage() {
  return (
    <div className="bg-background px-safe pb-6 sm:pb-8 lg:pb-12">
      <div className="mx-auto max-w-screen-lg px-4 md:px-8">
        <section className="">
          <H1 className="text-foreground mb-4 text-3xl md:mb-6 lg:text-5xl">
            Blog
          </H1>

          <p className="text-muted-foreground mb-8 md:text-lg">
            In our latest blog, we dissect the unique obstacles startups face in
            software development. From navigating tech stack decisions to
            optimizing resource allocation, discover practical tips to empower
            startups in the competitive tech environment.
          </p>

          <div className="grid gap-2 sm:grid-cols-1 md:grid-cols-2 md:gap-6 xl:gap-8">
            {posts.map((post) => {
              const postHref = `/blog`

              return (
                <article
                  key={post.id}
                  className="bg-background flex flex-col overflow-hidden rounded-lg border"
                >
                  <Link
                    href={postHref}
                    className="bg-muted group relative block h-48 overflow-hidden md:h-64"
                  >
                    <Image
                      src={post.imageUrl}
                      loading="lazy"
                      width={600}
                      height={200}
                      alt={post.title}
                      className="absolute inset-0 h-full w-full object-contain object-center transition duration-200 group-hover:scale-110 dark:bg-gray-200"
                    />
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
