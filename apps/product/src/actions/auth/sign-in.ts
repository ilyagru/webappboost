'use server'

import * as z from 'zod'
import { AuthError } from 'next-auth'
import {
  createTwoFactorConfirmation,
  deleteTwoFactorConfirmationById,
  deleteTwoFactorTokenById,
  generateTwoFactorTokenByEmail,
  generateVerificationTokenByEmailAndId,
  getTwoFactorConfirmationByUserId,
  getTwoFactorTokenByEmail,
  getUserByEmail
} from '@webappboost/database'
import { signIn } from '@product/lib/auth'
import { sendgridEmailClient } from '@product/lib/emails'
import { SignInSchema } from '@product/lib/schemas'
import { DEFAULT_SIGNIN_REDIRECT } from '@product/lib/auth-config'

export const signInAction = async (
  values: z.infer<typeof SignInSchema>,
  callbackUrl?: string | null
) => {
  const validatedFields = SignInSchema.safeParse(values)

  if (!validatedFields.success) {
    return { error: 'Invalid fields.' }
  }

  const { email, password, code } = validatedFields.data

  const existingUser = await getUserByEmail(email)

  if (!existingUser || !existingUser.email || !existingUser.password) {
    return { error: 'Email does not exist or invalid credentials.' }
  }

  if (!existingUser.emailVerified) {
    const verificationToken = await generateVerificationTokenByEmailAndId(
      existingUser.email,
      existingUser.id
    )

    await sendgridEmailClient.sendVerificationEmail(
      verificationToken.token,
      verificationToken.email
    )

    return { success: 'Confirmation email has been sent.' }
  }

  if (existingUser.isTwoFactorEnabled && existingUser.email) {
    if (code) {
      const twoFactorToken = await getTwoFactorTokenByEmail(existingUser.email)

      if (!twoFactorToken) {
        return { error: 'Invalid code.' }
      }

      if (twoFactorToken.token !== code) {
        return { error: 'Invalid code.' }
      }

      const hasExpired = new Date(twoFactorToken.expiresAt) < new Date()

      if (hasExpired) {
        return { error: 'Code has expired.' }
      }

      await deleteTwoFactorTokenById(twoFactorToken.id)

      const existingConfirmation = await getTwoFactorConfirmationByUserId(
        existingUser.id
      )

      if (existingConfirmation) {
        await deleteTwoFactorConfirmationById(existingConfirmation.id)
      }

      await createTwoFactorConfirmation(existingUser.id)
    } else {
      const twoFactorToken = await generateTwoFactorTokenByEmail(
        existingUser.email
      )
      await sendgridEmailClient.sendTwoFactorCodeEmail(
        twoFactorToken.token,
        twoFactorToken.email
      )

      return { twoFactor: true }
    }
  }

  try {
    await signIn('credentials', {
      email,
      password,
      redirectTo: callbackUrl || DEFAULT_SIGNIN_REDIRECT
    })
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return { error: 'Invalid credentials.' }
        default:
          return { error: 'Something went wrong.' }
      }
    }

    throw error
  }

  return { error: 'Something went wrong.' }
}
