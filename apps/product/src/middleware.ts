import NextAuth from 'next-auth'
import {
  authConfig,
  DEFAULT_SIGNIN_REDIRECT,
  API_AUTH_PREFIX,
  AUTH_ROUTES,
  PUBLIC_ROUTES
} from '@product/lib/auth-config'
import { NextResponse } from 'next/server'

// Apply Middleware on these paths.
export const config = {
  matcher: ['/((?!.+\\.[\\w]+$|_next|studio).*)', '/', '/(api|trpc)(.*)']
}

const { auth } = NextAuth(authConfig)

export default auth((req) => {
  const { nextUrl } = req
  const isLoggedIn = !!req.auth

  // Next-auth handles auth api routes.
  const isApiAuthRoute = nextUrl.pathname.startsWith(API_AUTH_PREFIX)

  if (isApiAuthRoute) {
    return NextResponse.next()
  }

  // Redirect from auth routes if the user is already signed in.
  const isAuthRoute = AUTH_ROUTES.includes(nextUrl.pathname)

  if (isAuthRoute) {
    if (isLoggedIn) {
      return Response.redirect(new URL(DEFAULT_SIGNIN_REDIRECT, nextUrl))
    }
    return NextResponse.next()
  }

  // Allow public routes without signing in.
  // The main index route should always be allowed.
  const isPublicRoute =
    nextUrl.pathname === '/' ||
    PUBLIC_ROUTES.find((route) => nextUrl.pathname.startsWith(route))

  if (!isLoggedIn && !isPublicRoute) {
    let callbackUrl = nextUrl.pathname
    if (nextUrl.search) {
      callbackUrl += nextUrl.search
    }

    const encodedCallbackUrl = encodeURIComponent(callbackUrl)

    return Response.redirect(
      new URL(`/auth/sign-in?callbackUrl=${encodedCallbackUrl}`, nextUrl)
    )
  }

  return NextResponse.next()
})
