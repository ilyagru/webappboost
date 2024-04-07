import { Prisma } from '@prisma/client'
import { v4 as uuidv4 } from 'uuid'
import prisma from '../prisma'

export const createVerificationToken = async (
  data: Prisma.VerificationTokenCreateInput
) =>
  prisma.verificationToken.create({
    data
  })

export const getVerificationTokenByToken = async (token: string) => {
  try {
    const verificationToken = await prisma.verificationToken.findUnique({
      where: { token }
    })

    return verificationToken
  } catch {
    return null
  }
}

export const getVerificationTokenByEmail = async (email: string) => {
  try {
    const verificationToken = await prisma.verificationToken.findFirst({
      where: { email }
    })

    return verificationToken
  } catch {
    return null
  }
}

export const deleteVerificationTokenById = async (id: string) => {
  await prisma.verificationToken.delete({
    where: { id }
  })
}

export const generateVerificationTokenByEmailAndId = async (
  email: string,
  userId: string
) => {
  const existingToken = await getVerificationTokenByEmail(email)

  if (existingToken) {
    await deleteVerificationTokenById(existingToken.id)
  }

  const token = uuidv4()
  const expiresAt = new Date(new Date().getTime() + 3600 * 1000)

  const verificationToken = await createVerificationToken({
    email,
    userId,
    token,
    expiresAt
  })

  return verificationToken
}
