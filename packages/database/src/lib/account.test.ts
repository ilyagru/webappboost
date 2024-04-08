import { Account } from '@prisma/client'
import { getAccountByUserId } from './account'
import { prismaMock } from '../../__mocks__/prisma'

describe('Account', () => {
  test('should get an account by user id', async () => {
    const account: Account = {
      id: '123',
      userId: '456',
      type: 'OAuth',
      provider: 'google',
      providerAccountId: '789',
      refresh_token: '111',
      access_token: '222',
      expires_at: Date.now(),
      token_type: 'token',
      scope: 'profile',
      id_token: '333',
      session_state: null
    }

    prismaMock.account.findFirst.mockResolvedValue(account)

    await expect(getAccountByUserId('456')).resolves.toEqual(account)
  })
})
