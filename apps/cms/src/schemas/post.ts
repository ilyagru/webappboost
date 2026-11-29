import { defineArrayMember, defineField, defineType } from 'sanity'

export default defineType({
  name: 'post',
  type: 'document',
  title: 'Post',
  fields: [
    defineField({
      type: 'string',
      name: 'title',
      title: 'Title',
      description: 'The title of the post.',
      validation: (Rule) => Rule.required().min(10).max(200)
    }),
    defineField({
      type: 'slug',
      name: 'slug',
      title: 'Slug',
      description: 'The slug of the post. It is used as ID and for URLs.',
      options: {
        source: 'title',
        maxLength: 200
      },
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'author',
      title: 'Author',
      description: 'The author of the post.',
      type: 'reference',
      to: { type: 'author' }
    }),
    defineField({
      type: 'date',
      name: 'publishedAt',
      title: 'Published At',
      description: 'The publish date of the post.',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      type: 'image',
      name: 'cover',
      title: 'Cover',
      description:
        'The main cover image of the post. It is also used for SEO og image.',
      options: {
        hotspot: true,
        metadata: ['lqip']
      }
    }),
    defineField({
      name: 'categories',
      title: 'Categories',
      description: 'The categories of the post.',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: { type: 'category' } })]
    }),
    defineField({
      type: 'array',
      name: 'keywords',
      title: 'Keywords',
      description: 'The keywords of the post. These are used for SEO.',
      options: {
        layout: 'tags'
      },
      of: [defineArrayMember({ type: 'string' })],
      validation: (Rule) => Rule.min(2).max(20)
    }),
    defineField({
      type: 'text',
      name: 'summary',
      title: 'Summary',
      description:
        'The summary of the post. It is used for previewing the post and for link share.',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      type: 'block-content',
      name: 'content',
      title: 'Body',
      description: 'The content of the post.',
      validation: (Rule) => Rule.required()
    })
  ],
  orderings: [
    {
      title: 'Latest',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }]
    },
    {
      title: 'Title',
      name: 'titleDesc',
      by: [{ field: 'title', direction: 'desc' }]
    }
  ],
  preview: {
    select: {
      title: 'title',
      author: 'author.name',
      media: 'mainImage'
    },
    prepare(selection) {
      const { author } = selection
      return { ...selection, subtitle: author && `by ${author}` }
    }
  }
})
