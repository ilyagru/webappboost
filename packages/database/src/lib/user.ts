import { Prisma } from '@prisma/client'
import prisma from '../prisma'

export const createUser = async (
  name: string,
  email: string,
  password: string
) => {
  try {
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password
      }
    })

    return user
  } catch {
    return null
  }
}

export const getUserByEmail = async (email: string) => {
  try {
    const user = await prisma.user.findUnique({ where: { email } })

    return user
  } catch {
    return null
  }
}

export const getUserById = async (id?: string) => {
  try {
    const user = await prisma.user.findUnique({ where: { id } })

    return user
  } catch {
    return null
  }
}

export const getUserTierById = async (id: string) => {
  const user = await getUserById(id)
  return user?.tier
}

export const updateUserById = async (
  id: string,
  data: Prisma.UserUpdateInput
) =>
  prisma.user.update({
    where: { id },
    data
  })

export const updateUserByCustomerId = async (
  id: string,
  data: Prisma.UserUpdateInput
) =>
  prisma.user.update({
    where: { stripeCustomerId: id },
    data
  })

export const updateUserPasswordById = async (id: string, password: string) =>
  prisma.user.update({
    where: { id },
    data: { password }
  })

export const updateUserEmailVerifiedById = async (
  id: string,
  data?: { email: string }
) =>
  prisma.user.update({
    where: { id },
    data: {
      emailVerified: new Date(),
      ...data
    }
  })
