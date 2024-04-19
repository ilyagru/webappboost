import { notFound } from 'next/navigation'
import { getRequestConfig } from 'next-intl/server'
// To use static rendering with next-intl, setRequestLocale has to be called in every page and layout.
// https://next-intl-docs.vercel.app/docs/getting-started/app-router#static-rendering
// eslint-disable-next-line camelcase
export { unstable_setRequestLocale as setRequestLocale } from 'next-intl/server'

import { createSharedPathnamesNavigation } from 'next-intl/navigation'
import { LOCALES, Locale } from '@webappboost/intl'

// Learn more about next-intl: https://next-intl-docs.vercel.app/docs/getting-started

export const LOCALE_PREFIX = 'as-needed' as const

export default getRequestConfig(async ({ locale }) => {
  const typedLocale = locale as Locale

  // Validate that the incoming `locale` parameter is valid.
  if (!LOCALES.includes(typedLocale)) {
    notFound()
  }

  return {
    messages: (await import(`@webappboost/intl`))[typedLocale]
  }
})

// next-intl provides drop-in replacements for common Next.js navigation APIs that automatically handle the user locale behind the scenes.
// Learn more: https://next-intl-docs.vercel.app/docs/routing/navigation
export const { Link, redirect, usePathname, useRouter } =
  createSharedPathnamesNavigation({
    locales: LOCALES,
    localePrefix: LOCALE_PREFIX
  })
