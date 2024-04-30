import NextAuth from 'next-auth'
import {
  prisma,
  UserRole,
  deleteTwoFactorConfirmationById,
  getAccountByUserId,
  getTwoFactorConfirmationByUserId,
  getUserById,
  updateUserEmailVerifiedById,
  UserTier
} from '@webappboost/database'
import { authConfig } from '@webpro/lib/auth-config'
import { PrismaAdapter } from '@auth/prisma-adapter'

export const {
  handlers: { GET, POST },
  auth,
  signIn,
  signOut,
  // eslint-disable-next-line camelcase
  unstable_update: update
} = NextAuth({
  pages: {
    signIn: '/auth/sign-in',
    error: '/auth/error'
  },
  events: {
    async linkAccount({ user }) {
      if (user.id) {
        await updateUserEmailVerifiedById(user.id)
      }
    }
  },
  callbacks: {
    async signIn({ user, account }) {
      // Allow OAuth without email verification.
      if (account?.provider !== 'credentials') {
        return true
      }

      const existingUser = await getUserById(user.id)

      // Prevent sign in without email verification.
      if (!existingUser?.emailVerified) {
        return false
      }

      // Check Two-Factor confirmation if enabled.
      if (existingUser.isTwoFactorEnabled) {
        const twoFactorConfirmation = await getTwoFactorConfirmationByUserId(
          existingUser.id
        )

        if (!twoFactorConfirmation) {
          return false
        }

        // Delete Two-Factor confirmation for the next sign in.
        await deleteTwoFactorConfirmationById(twoFactorConfirmation.id)
      }

      return true
    },
    async session({ token, session }) {
      const newSession = { ...session }

      if (token.sub && session.user) {
        newSession.user.id = token.sub
      }

      if (token.role && newSession.user) {
        newSession.user.role = token.role as UserRole
      }

      if (token.tier && newSession.user) {
        newSession.user.tier = token.tier as UserTier
      }

      if (newSession.user) {
        newSession.user.name = token.name
        newSession.user.email = token.email as string
        newSession.user.isOAuth = token.isOAuth as boolean
        newSession.user.isTwoFactorEnabled = token.isTwoFactorEnabled as boolean
      }

      return newSession
    },
    async jwt({ token }) {
      if (!token.sub) {
        return token
      }

      const existingUser = await getUserById(token.sub)

      if (!existingUser) {
        return token
      }

      const existingAccount = await getAccountByUserId(existingUser.id)

      const newToken = { ...token }

      newToken.isOAuth = !!existingAccount
      newToken.name = existingUser.name
      newToken.email = existingUser.email
      newToken.role = existingUser.role
      newToken.tier = existingUser.tier
      newToken.isTwoFactorEnabled = existingUser.isTwoFactorEnabled

      return newToken
    }
  },
  adapter: PrismaAdapter(prisma),
  session: { strategy: 'jwt' },
  ...authConfig
})

export const getCurrentUser = async () => {
  const session = await auth()

  return session?.user
}

export const getCurrentUserRole = async () => {
  const session = await auth()

  return session?.user?.role
}
