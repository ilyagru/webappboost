import dynamic from 'next/dynamic'
import React from 'react'
import { useConfig } from 'nextra-theme-docs'
import Link from 'next/link'
import config from '@product/config'

const AppLogo = dynamic(() => import('@product/components/logos/app-logo'), {
  ssr: false
})

// There are issues with importing a variable which uses env variables,
// probably because Nextra consists of client components only.
// Hardcode for now.
const appName = 'webappboost'

// The Nextra doesn't support App Router and theme config has many incosistencies,
// so that is why here it is what it is.
// https://github.com/shuding/nextra/issues/1421

const nextraThemeConfig = {
  head: () => (
    <meta
      name="theme-color"
      media="(prefers-color-scheme: light)"
      content="hsl(0 0% 100%)"
    />
  ),
  useNextSeoProps() {
    const { frontMatter } = useConfig()

    return {
      additionalLinkTags: [
        {
          href: '/manifest.json',
          rel: 'manifest'
        },
        {
          href: '/favicon.ico',
          rel: 'icon',
          type: 'image/x-icon',
          sizes: '48x48'
        },
        {
          href: '/icon1.png',
          rel: 'icon',
          type: 'image/png',
          sizes: '32x32'
        },
        {
          href: '/icon2.png',
          rel: 'icon',
          type: 'image/png',
          sizes: '16x16'
        },
        {
          href: '/apple-icon.png',
          rel: 'apple-touch-icon',
          type: 'image/png',
          sizes: '180x180'
        }
      ],
      additionalMetaTags: [
        {
          name: 'theme-color',
          media: '(prefers-color-scheme: light)',
          content: 'hsl(0 0% 100%)'
        },
        {
          name: 'theme-color',
          media: '(prefers-color-scheme: dark)',
          content: 'hsl(224 71.4% 4.1%)'
        },
        {
          name: 'referrer',
          content: 'strict-origin-when-cross-origin'
        },
        {
          name: 'category',
          content: 'technology'
        },
        {
          name: 'apple-mobile-web-app-capable',
          content: 'yes'
        },
        {
          name: 'apple-mobile-web-app-title',
          content: appName
        },
        {
          name: 'apple-mobile-web-app-status-bar-style',
          content: 'default'
        },
        {
          name: 'twitter:description',
          content: config.description
        }
      ],
      titleTemplate: `%s | ${appName} documentation`,
      description: frontMatter.description || config.description,
      openGraph: {
        images: [
          {
            url: frontMatter.image || '/icons/icon-1200x630.png',
            alt: 'Website icon',
            type: 'image/png',
            width: 1200,
            height: 630
          }
        ],
        type: 'website',
        siteName: appName,
        url: 'https://webappboost.com/docs/introduction'
      },
      twitter: {
        cardType: 'summary',
        site: config.social.twitter,
        card: 'summary',
        title: appName,
        description: config.description,
        images: [
          {
            url: '/icons/icon-512x512.png',
            alt: 'Website icon',
            type: 'image/png',
            width: 512,
            height: '512'
          }
        ]
      }
    }
  },
  primaryHue: { light: 217, dark: 205 },
  primarySaturation: { light: 91.2, dark: 100 },
  project: { icon: null },
  feedback: { content: null },
  editLink: { text: null },
  logo: (
    <div className="inline-flex items-center gap-2 text-lg font-black md:text-xl">
      <AppLogo className="w-12" />
      <span className="text-foreground inline-flex items-center gap-2 text-lg font-black md:text-xl">
        {appName.toLocaleUpperCase()}
      </span>
    </div>
  ),
  footer: {
    text: (
      <div className="text-center text-sm">
        © {new Date().getFullYear()} -{' '}
        <Link href="/" className="text-foreground underline underline-offset-4">
          {appName}
        </Link>
        . All rights reserved. Created by{' '}
        <a
          href="https://ilyagru.com"
          className="text-foreground underline underline-offset-4"
          target="_blank"
        >
          ilyagru
        </a>
        .
      </div>
    )
  }
}

export default nextraThemeConfig
