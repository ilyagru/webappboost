'use server'

import {
  deleteVerificationTokenById,
  getUserById,
  getVerificationTokenByToken,
  updateUserEmailVerifiedById
} from '@webappboost/database'

export const verifyAction = async (token: string) => {
  const existingToken = await getVerificationTokenByToken(token)

  if (!existingToken) {
    return { error: 'Token does not exist.' }
  }

  const hasExpired = new Date(existingToken.expiresAt) < new Date()

  if (hasExpired) {
    return { error: 'Token has expired.' }
  }

  const existingUser = await getUserById(existingToken.userId)

  if (!existingUser) {
    return { error: 'Email does not exist.' }
  }

  await updateUserEmailVerifiedById(existingUser.id, {
    email: existingToken.email
  })

  await deleteVerificationTokenById(existingToken.id)

  return { success: 'Email has been verified.' }
}
