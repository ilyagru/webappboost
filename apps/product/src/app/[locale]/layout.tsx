import { ReactNode, Suspense } from 'react'
import { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import config from '@product/config'
import Providers from '@product/lib/providers'
import { Toaster, classNames } from '@webappboost/ui'
import { LOCALES } from '@webappboost/intl'
import { setRequestLocale } from '@product/lib/intl'
import AnalyticsScripts from '@product/components/analytics-scripts'

import '@webappboost/ui/src/styles/globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter'
})

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'hsl(0 0% 100%)' },
    { media: '(prefers-color-scheme: dark)', color: 'hsl(224 71.4% 4.1%)' }
  ],
  initialScale: 1,
  minimumScale: 1,
  viewportFit: 'cover',
  width: 'device-width'
}

// Common metadata for the entire website.
export const metadata: Metadata = {
  title: {
    absolute: `${config.appName} - ${config.title}`,
    template: `%s | ${config.appName}`
  },
  description: config.description,
  category: 'technology',
  keywords: [
    'Next.js',
    'React.js',
    'Next.js starter',
    'Next.js app template',
    'Next.js boilerplate',
    'nextjs app router',
    'nextjs saas template',
    'web app',
    'web app boost',
    'frontend project',
    'code boilerplate',
    'saas template',
    'turborepo',
    'app kick start',
    'launch app fast',
    'preconfigured tech',
    'starter kit'
  ],
  referrer: 'strict-origin-when-cross-origin',
  metadataBase: new URL(config.siteUrl),
  other: {
    'msapplication-TileImage': '/icons/icon-192x192.png',
    'msapplication-TileColor': 'hsl(222.2 84% 4.9%)'
  },
  alternates: {
    canonical: config.siteUrl,
    types: {
      'application/rss+xml': [
        {
          url: new URL('/rss.xml', config.siteUrl),
          title: `${config.appName} RSS Feed`
        }
      ]
    }
  },
  twitter: {
    card: 'summary',
    title: config.appName,
    description: config.description,
    site: config.social.twitter,
    images: [
      {
        url: '/icons/icon-512x512.png',
        alt: 'Website icon',
        type: 'image/png',
        width: 512,
        height: '512'
      }
    ]
  },
  openGraph: {
    type: 'website',
    siteName: config.appName,
    title: config.title,
    description: config.description,
    url: config.siteUrl,
    images: [
      {
        url: '/icons/icon-1200x630.png',
        alt: 'Website icon',
        type: 'image/png',
        width: 1200,
        height: 630
      }
    ]
  },
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: config.appName
  }
}

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }))
}

type RootLayoutProps = {
  children: ReactNode
  params: { locale: string }
}

export default function RootLayout({
  children,
  params: { locale }
}: RootLayoutProps) {
  setRequestLocale(locale)

  return (
    <html lang={locale} suppressHydrationWarning className="scroll-smooth">
      <head />
      <body
        className={classNames(
          'bg-background min-h-screen font-sans antialiased',
          inter.variable
        )}
      >
        <Providers>
          {children}
          <Toaster />
        </Providers>

        <Suspense>
          <AnalyticsScripts />
        </Suspense>
      </body>
    </html>
  )
}
