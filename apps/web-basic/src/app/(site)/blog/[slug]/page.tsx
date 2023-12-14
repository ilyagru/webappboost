import PortableTextRenderer from '@web-basic/components/portable-text-renderer'
import config from '@web-basic/config'
import sanityClient from '@web-basic/lib/cms'
import { H1, P, Separator } from '@webappboost/ui'
import { Metadata } from 'next'

type BlogPostPageProps = {
  params: { slug: string }
}

export async function generateMetadata({
  params
}: BlogPostPageProps): Promise<Metadata> {
  const post = await sanityClient.fetchBlogPostBySlug(params.slug)

  return {
    title: post.title,
    description: post.summary,
    keywords: post.keywords,
    alternates: {
      canonical: new URL(`/blog/${post.slug.current}`, config.siteUrl)
    }
  }
}

export async function generateStaticParams() {
  const slugs = await sanityClient.fetchAllBlogPostSlugs()
  return slugs.map((slug) => ({ slug }))
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const post = await sanityClient.fetchBlogPostBySlug(params.slug)

  return (
    <article className="bg-background px-safe pb-6 sm:pb-8 lg:pb-12">
      <div className="mx-auto max-w-screen-lg px-4 md:px-8">
        <H1 className="text-foreground mb-4 text-3xl md:mb-6 lg:text-5xl">
          {post.title}
        </H1>
        <P className="text-muted-foreground mb-8 md:text-lg">{post.summary}</P>
        <PortableTextRenderer value={post.content} />
        <Separator className="my-8" />
      </div>
    </article>
  )
}
