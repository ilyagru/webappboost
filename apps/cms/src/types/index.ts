import { ImageAsset, Slug, TypedObject } from 'sanity'

export type Author = {
  id: string
  slug: Slug
  name: string
  image?: ImageAsset
  bio?: string
}

export type Category = {
  title: string
  description?: string
}

export type Post = {
  id: string
  publishedAt: string
  title: string
  slug: Slug
  author?: Author
  summary: string
  cover?: ImageAsset
  keywords?: string[]
  categories?: string[]
  content: TypedObject[]
}
