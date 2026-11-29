import { Prisma } from '@prisma/client'
import { v4 as uuidv4 } from 'uuid'
import prisma from '../prisma'

export const createPasswordResetToken = async (
  data: Prisma.PasswordResetTokenCreateInput
) =>
  prisma.passwordResetToken.create({
    data
  })

export const getPasswordResetTokenByEmail = async (email: string) => {
  try {
    const passwordResetToken = await prisma.passwordResetToken.findFirst({
      where: { email }
    })

    return passwordResetToken
  } catch {
    return null
  }
}

export const getPasswordResetTokenByToken = async (token: string) => {
  try {
    const passwordResetToken = await prisma.passwordResetToken.findUnique({
      where: { token }
    })

    return passwordResetToken
  } catch {
    return null
  }
}

export const deletePasswordResetTokenById = async (id: string) => {
  await prisma.passwordResetToken.delete({
    where: { id }
  })
}

export const generatePasswordResetTokenByEmail = async (email: string) => {
  const existingToken = await getPasswordResetTokenByEmail(email)

  if (existingToken) {
    await deletePasswordResetTokenById(existingToken.id)
  }

  const token = uuidv4()
  const expiresAt = new Date(new Date().getTime() + 3600 * 1000)

  const passwordResetToken = await createPasswordResetToken({
    email,
    token,
    expiresAt
  })

  return passwordResetToken
}
