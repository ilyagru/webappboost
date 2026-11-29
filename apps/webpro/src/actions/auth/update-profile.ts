'use server'

import * as z from 'zod'
import { ProfileSchema } from '@webpro/lib/schemas'
import {
  generateVerificationTokenByEmailAndId,
  getUserByEmail,
  getUserById,
  updateUserById,
  hashPassword,
  comparePasswords
} from '@webappboost/database'
import { sendgridEmailClient } from '@webpro/lib/emails'
import { getCurrentUser, update } from '@webpro/lib/auth'

export const updateProfileAction = async (
  values: z.infer<typeof ProfileSchema>
) => {
  const user = await getCurrentUser()

  if (!user) {
    return { error: 'Unauthorized.' }
  }

  const dbUser = await getUserById(user.id)

  if (!dbUser) {
    return { error: 'Unauthorized.' }
  }

  const newUserValues = { ...values }

  if (user.isOAuth) {
    newUserValues.email = undefined
    newUserValues.password = undefined
    newUserValues.newPassword = undefined
    newUserValues.isTwoFactorEnabled = undefined
  }

  if (values.email && values.email !== user.email) {
    const existingUser = await getUserByEmail(values.email)

    if (existingUser && existingUser.id !== user.id) {
      return { error: 'Email already in use.' }
    }

    const verificationToken = await generateVerificationTokenByEmailAndId(
      values.email,
      dbUser.id
    )
    await sendgridEmailClient.sendVerificationEmail(
      verificationToken.token,
      verificationToken.email
    )

    return { success: 'Verification email has been sent.' }
  }

  if (values.password && values.newPassword && dbUser.password) {
    const passwordsMatch = await comparePasswords(
      values.password,
      dbUser.password
    )

    if (!passwordsMatch) {
      return { error: 'Incorrect password.' }
    }

    const hashedPassword = await hashPassword(values.newPassword)
    newUserValues.password = hashedPassword
    newUserValues.newPassword = undefined
  }

  const updatedUser = await updateUserById(dbUser.id, newUserValues)

  // Sync new user with current session.
  update({
    user: {
      name: updatedUser.name,
      email: updatedUser.email,
      isTwoFactorEnabled: updatedUser.isTwoFactorEnabled,
      role: updatedUser.role,
      tier: updatedUser.tier
    }
  })

  return { success: 'Profile has been updated.' }
}
