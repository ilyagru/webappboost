import prisma from '../prisma'

export const createTwoFactorConfirmation = async (userId: string) =>
  prisma.twoFactorConfirmation.create({
    data: {
      userId
    }
  })

export const getTwoFactorConfirmationByUserId = async (userId: string) => {
  try {
    const twoFactorConfirmation = await prisma.twoFactorConfirmation.findUnique(
      {
        where: { userId }
      }
    )

    return twoFactorConfirmation
  } catch {
    return null
  }
}

export const deleteTwoFactorConfirmationById = async (id: string) => {
  await prisma.twoFactorConfirmation.delete({
    where: { id }
  })
}
