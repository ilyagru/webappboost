import { PasswordResetToken } from '@prisma/client'
import { createPasswordResetToken } from './password-reset-token'
import { prismaMock } from '../../__mocks__/prisma'

describe('PasswordResetToken', () => {
  test('should create a password reset token', async () => {
    const expiresAt = new Date()
    const passwordResetToken: PasswordResetToken = {
      id: '123',
      email: 'hello@prisma.io',
      token: '1234567',
      expiresAt
    }

    prismaMock.passwordResetToken.create.mockResolvedValue(passwordResetToken)

    await expect(
      createPasswordResetToken({
        email: 'hello@prisma.io',
        token: '1234567',
        expiresAt
      })
    ).resolves.toEqual(passwordResetToken)
  })
})
