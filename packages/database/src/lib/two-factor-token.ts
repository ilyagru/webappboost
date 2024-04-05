import { Prisma } from '@prisma/client'
import crypto from 'crypto'
import prisma from '../prisma'

export const createTwoFactorToken = async (
  data: Prisma.TwoFactorTokenCreateInput
) =>
  prisma.twoFactorToken.create({
    data
  })

export const getTwoFactorTokenByToken = async (token: string) => {
  try {
    const twoFactorToken = await prisma.twoFactorToken.findUnique({
      where: { token }
    })

    return twoFactorToken
  } catch {
    return null
  }
}

export const getTwoFactorTokenByEmail = async (email: string) => {
  try {
    const twoFactorToken = await prisma.twoFactorToken.findFirst({
      where: { email }
    })

    return twoFactorToken
  } catch {
    return null
  }
}

export const deleteTwoFactorTokenById = async (id: string) => {
  await prisma.twoFactorToken.delete({
    where: { id }
  })
}

export const generateTwoFactorTokenByEmail = async (email: string) => {
  const existingToken = await getTwoFactorTokenByEmail(email)

  if (existingToken) {
    await deleteTwoFactorTokenById(existingToken.id)
  }

  const token = crypto.randomInt(100_000, 1_000_000).toString()
  const expiresAt = new Date(new Date().getTime() + 5 * 60 * 1000)

  const twoFactorToken = await createTwoFactorToken({
    email,
    token,
    expiresAt
  })

  return twoFactorToken
}
