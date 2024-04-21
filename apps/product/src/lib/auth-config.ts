import { getUserByEmail, comparePasswords } from '@webappboost/database'
import { NextAuthConfig } from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import Google from 'next-auth/providers/google'
import { SignInSchema } from '@product/lib/schemas'

/**
 * Routes that are accessible to the public and do not require authentication.
 * It does not inlcude '/' which should always be public.
 */
export const PUBLIC_ROUTES = [
  '/',
  '/privacy-policy',
  '/terms-of-service',
  '/license',
  '/docs',
  '/blog',
  '/auth/verify',
  '/thank-you'
] as const

/**
 * Routes that are used for authentication
 * and will redirect signed in users to /dashboard.
 */
export const AUTH_ROUTES = [
  '/auth',
  '/auth/sign-in',
  '/auth/sign-up',
  '/auth/error',
  '/auth/reset-password',
  '/auth/new-password'
] as const

/**
 * The prefix for API authentication routes.
 * Routes that start with this prefix are used for API authentication purposes.
 */
export const API_AUTH_PREFIX = '/api/auth' as const

/**
 * The default redirect path after signing in.
 */
export const DEFAULT_SIGNIN_REDIRECT = '/dashboard' as const

export const authConfig = {
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET
    }),
    Credentials({
      async authorize(credentials) {
        const validatedFields = SignInSchema.safeParse(credentials)

        if (validatedFields.success) {
          const { email, password } = validatedFields.data

          const user = await getUserByEmail(email)

          if (!user || !user.password) {
            return null
          }

          const passwordsMatch = await comparePasswords(password, user.password)

          if (passwordsMatch) {
            return user
          }
        }

        return null
      }
    })
  ]
} satisfies NextAuthConfig
