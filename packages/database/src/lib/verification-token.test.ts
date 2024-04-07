import { VerificationToken } from '@prisma/client'
import { createVerificationToken } from './verification-token'
import { prismaMock } from '../../__mocks__/prisma'

describe('VerificationToken', () => {
  test('should create a new verification token', async () => {
    const expiresAt = new Date()
    const verificationToken: VerificationToken = {
      id: '123',
      userId: '456',
      email: 'hello@prisma.io',
      token: '1234567',
      expiresAt
    }

    prismaMock.verificationToken.create.mockResolvedValue(verificationToken)

    await expect(
      createVerificationToken({
        email: 'hello@prisma.io',
        token: '1234567',
        userId: '456',
        expiresAt
      })
    ).resolves.toEqual(verificationToken)
  })
})
