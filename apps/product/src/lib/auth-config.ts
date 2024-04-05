import { getUserByEmail, comparePasswords } from '@webappboost/database'
import { NextAuthConfig } from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import Google from 'next-auth/providers/google'
import { SignInSchema } from '@product/lib/schemas'

/**
 * Routes that are accessible to the public and do not require authentication.
 * It does not inlcude '/' which should always be public.
 * @type {string[]}
 */
export const PUBLIC_ROUTES: string[] = [
  '/privacy-policy',
  '/terms-of-service',
  '/license',
  '/docs',
  '/blog',
  '/api/payments',
  '/api/subscribe',
  '/auth/verify'
]

/**
 * Routes that are used for authentication
 * and will redirect signed in users to /dashboard.
 * @type {string[]}
 */
export const AUTH_ROUTES: string[] = [
  '/auth',
  '/auth/sign-in',
  '/auth/sign-up',
  '/auth/error',
  '/auth/reset-password',
  '/auth/new-password'
]

/**
 * The prefix for API authentication routes.
 * Routes that start with this prefix are used for API authentication purposes.
 * @type {string}
 */
export const API_AUTH_PREFIX: string = '/api/auth'

/**
 * The default redirect path after signing in.
 * @type {string}
 */
export const DEFAULT_SIGNIN_REDIRECT: string = '/dashboard'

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
