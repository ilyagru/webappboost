import config from '@product/config'
import { ReactNode } from 'react'

export const metadata = {
  title: `${config.appName} - Sanity CMS Studio`,
  description:
    "Sanity Studio is a real-time collaborative application for content creation. It's open-source and connects to the hosted Content Lake."
}

type StudioLayoutProps = {
  children: ReactNode
}

// Learn about Sanity Studio: https://www.sanity.io/docs/sanity-studio

// Since the RootLayout belongs to the [locale] folder, this layout is required
// to run Sanity studio within.
export default function StudioLayout({ children }: StudioLayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
