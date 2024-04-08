import { TwoFactorConfirmation } from '@prisma/client'
import { createTwoFactorConfirmation } from './two-factor-confirmation'
import { prismaMock } from '../../__mocks__/prisma'

describe('TwoFactorConfirmation', () => {
  test('should create a two-factor confirmation', async () => {
    const twoFactorConfirmation: TwoFactorConfirmation = {
      id: '123',
      userId: '456'
    }

    prismaMock.twoFactorConfirmation.create.mockResolvedValue(
      twoFactorConfirmation
    )

    await expect(createTwoFactorConfirmation('456')).resolves.toEqual(
      twoFactorConfirmation
    )
  })
})
