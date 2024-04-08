import { TwoFactorToken } from '@prisma/client'
import {
  createTwoFactorToken,
  generateTwoFactorTokenByEmail
} from './two-factor-token'
import { prismaMock } from '../../__mocks__/prisma'

describe('TwoFactorToken', () => {
  test('should create a two-factor token', async () => {
    const expiresAt = new Date()
    const twoFactorToken: TwoFactorToken = {
      id: '123',
      email: 'hello@prisma.io',
      token: '124',
      expiresAt
    }

    prismaMock.twoFactorToken.create.mockResolvedValue(twoFactorToken)

    await expect(
      createTwoFactorToken({
        email: 'hello@prisma.io',
        token: '124',
        expiresAt
      })
    ).resolves.toEqual(twoFactorToken)
  })

  test('should generate a two-factor token', async () => {
    const expiresAt = new Date()
    const twoFactorToken: TwoFactorToken = {
      id: '123',
      email: 'hello@prisma.io',
      token: '124',
      expiresAt
    }

    prismaMock.twoFactorToken.create.mockResolvedValue(twoFactorToken)

    await expect(
      generateTwoFactorTokenByEmail('hello@prisma.io')
    ).resolves.toEqual(twoFactorToken)
  })
})
