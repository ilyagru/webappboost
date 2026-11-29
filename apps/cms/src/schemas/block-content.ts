import { defineArrayMember, defineField, defineType } from 'sanity'

/**
 * This is the schema definition for the rich text fields used for
 * for this blog studio. When you import it in schemas.js it can be
 * reused in other parts of the studio with:
 *  {
 *    name: 'someName',
 *    title: 'Some title',
 *    type: 'blockContent'
 *  }
 */
export default defineType({
  name: 'block-content',
  type: 'array',
  title: 'Content',
  description: 'The rich-text content of the document.',
  of: [
    defineArrayMember({
      type: 'block',
      name: 'block',
      // Styles let you set what your user can mark up blocks with. These
      // correspond with HTML tags, but you can set any title or value
      // you want and decide how you want to deal with it where you want to
      // use your content.
      styles: [
        { title: 'Normal', value: 'normal' },
        { title: 'H1', value: 'h1' },
        { title: 'H2', value: 'h2' },
        { title: 'H3', value: 'h3' },
        { title: 'H4', value: 'h4' },
        { title: 'Quote', value: 'blockquote' }
      ],
      // Marks let you mark up inline text in the block editor.
      marks: {
        // Annotations can be any object structure - e.g. a link or a footnote.
        annotations: [
          {
            name: 'link',
            type: 'object',
            title: 'External link',
            description: 'Link to any other external page.',
            fields: [
              defineField({
                name: 'href',
                type: 'url',
                title: 'URL',
                validation: (Rule) =>
                  Rule.uri({
                    allowRelative: false,
                    scheme: ['https', 'mailto', 'tel']
                  })
              }),
              defineField({
                title: 'Open in new tab',
                name: 'blank',
                description:
                  'It indicates if the link should be opened in a new tab. Learn more: https://css-tricks.com/use-target_blank/',
                type: 'boolean',
                initialValue: true
              })
            ]
          },
          {
            name: 'internalLink',
            type: 'object',
            title: 'Internal link',
            description: 'Link to another Post.',
            fields: [
              defineField({
                name: 'reference',
                type: 'reference',
                title: 'Reference',
                to: [{ type: 'post' }]
              })
            ]
          }
        ]
      }
    }),
    // You can add additional types here. Note that you can't use
    // primitive types such as 'string' and 'number' in the same array
    // as a block type.
    defineArrayMember({
      type: 'image',
      name: 'image',
      title: 'Image',
      options: { hotspot: true },
      fields: [
        defineField({
          type: 'text',
          name: 'alt',
          title: 'Alternative text',
          description: `Some of your visitors cannot see images,
            be they blind, color-blind, low-sighted;
            alternative text is of great help for those
            people that can rely on it to have a good idea of
            what's on your page.`
        })
      ]
    }),
    defineArrayMember({
      type: 'code',
      options: {
        withFilename: true
      }
    })
  ]
})
