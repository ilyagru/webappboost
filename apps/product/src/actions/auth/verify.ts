'use server'

import {
  deleteVerificationTokenById,
  getUserByEmail,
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

  const existingUser = await getUserByEmail(existingToken.email)

  if (!existingUser) {
    return { error: 'Email does not exist.' }
  }

  await updateUserEmailVerifiedById(existingUser.id)

  await deleteVerificationTokenById(existingToken.id)

  return { success: 'Email has been verified.' }
}
