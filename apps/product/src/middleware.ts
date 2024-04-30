import NextAuth from 'next-auth'
import {
  authConfig,
  DEFAULT_SIGNIN_REDIRECT,
  AUTH_ROUTES,
  PUBLIC_ROUTES
} from '@product/lib/auth-config'
import createIntlMiddleware from 'next-intl/middleware'
import appConfig from '@product/config'
import { LOCALES, Locale } from '@webappboost/intl'
import { NextMiddleware } from 'next/server'
import { testIncludePathname } from '@product/lib/utils/pathname'
import { LOCALE_PREFIX } from '@product/lib/intl'

// Apply Middleware on these paths.
export const config = {
  matcher: ['/((?!.+\\.[\\w]+$|api|trpc|_next|studio|docs|.well-known).*)', '/']
}

// next-intl middleware
const intlMiddleware = createIntlMiddleware({
  locales: LOCALES,
  localePrefix: LOCALE_PREFIX,
  defaultLocale: appConfig.locale as Locale
})

// next-auth middleware
const authMiddleware = NextAuth(authConfig).auth((req) => {
  const { nextUrl } = req
  const isLoggedIn = !!req.auth

  const isAuthRoute = testIncludePathname(
    req.nextUrl.pathname,
    LOCALES,
    AUTH_ROUTES
  )

  // Redirect from the auth routes if the user is already signed in.
  if (isAuthRoute && isLoggedIn) {
    return Response.redirect(new URL(DEFAULT_SIGNIN_REDIRECT, nextUrl))
  }

  // Redirect from the protected routes if the user is not signed in.
  if (!isLoggedIn && !isAuthRoute) {
    let callbackUrl = nextUrl.pathname
    if (nextUrl.search) {
      callbackUrl += nextUrl.search
    }

    const encodedCallbackUrl = encodeURIComponent(callbackUrl)

    return Response.redirect(
      new URL(`/auth/sign-in?callbackUrl=${encodedCallbackUrl}`, nextUrl)
    )
  }

  return intlMiddleware(req)
})

const middleware: NextMiddleware = (req, event) => {
  const isPublicRoute = testIncludePathname(
    req.nextUrl.pathname,
    LOCALES,
    PUBLIC_ROUTES
  )
  const isAuthRoute = testIncludePathname(
    req.nextUrl.pathname,
    LOCALES,
    AUTH_ROUTES
  )

  if (isAuthRoute) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return authMiddleware(req, event as any)
  }

  if (isPublicRoute) {
    return intlMiddleware(req)
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return authMiddleware(req, event as any)
}

export default middleware
