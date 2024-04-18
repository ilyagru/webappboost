import {
  PortableText,
  PortableTextComponents,
  PortableTextMarkComponentProps
} from '@portabletext/react'
import { Link } from '@product/lib/intl'
import {
  Separator,
  H1,
  H2,
  H3,
  H4,
  P,
  Blockquote,
  Ul,
  Ol,
  InlineCode
} from '@webappboost/ui'
import { Slug, TypedObject } from '@webappboost/cms'

// Render content coming from CMS.
// Learn more: https://www.sanity.io/docs/portable-text-to-react

const portableTextComponents: PortableTextComponents = {
  block: {
    h1: ({ children }) => <H1>{children}</H1>,
    h2: ({ children }) => <H2 className="mt-10">{children}</H2>,
    h3: ({ children }) => <H3 className="mt-8">{children}</H3>,
    h4: ({ children }) => <H4 className="mt-6">{children}</H4>,
    normal: ({ children }) => <P>{children}</P>,
    blockquote: ({ children }) => <Blockquote>{children}</Blockquote>
  },
  list: {
    bullet: ({ children }) => <Ul>{children}</Ul>,
    number: ({ children }) => <Ol>{children}</Ol>
  },
  types: {
    dividerBlock: () => <Separator className="my-6" />
  },
  marks: {
    code: ({ children }) => <InlineCode>{children}</InlineCode>,
    link: (
      props: PortableTextMarkComponentProps<{
        _type: 'externaLink'
        href: string
        blank: boolean
      }>
    ) => (
      <a
        href={props.value?.href}
        target={props.value?.blank ? '_blank' : undefined}
        rel="nofollow noopener noreferrer"
        className="text-primary font-medium underline underline-offset-4"
      >
        {props.children}
      </a>
    ),
    internalLink: (
      props: PortableTextMarkComponentProps<{
        _type: 'internalLink'
        slug?: Slug
      }>
    ) => {
      const slug = props.value?.slug?.current

      return (
        <Link
          href={`/blog/${slug}`}
          className="text-primary font-medium underline underline-offset-4"
        >
          {props.children}
        </Link>
      )
    }
  }
}

type PortableTextRendererProps = {
  value: TypedObject[]
}

export default function PortableTextRenderer({
  value
}: PortableTextRendererProps) {
  return <PortableText value={value} components={portableTextComponents} />
}
