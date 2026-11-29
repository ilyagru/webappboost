import { User, UserRole, UserTier } from '@prisma/client'
import { createUser, updateUserById } from './user'
import { prismaMock } from '../../__mocks__/prisma'

describe('User', () => {
  it('should create a new user', async () => {
    const user: User = {
      id: '123',
      name: 'Rich',
      email: 'hello@prisma.io',
      emailVerified: null,
      image: null,
      password: null,
      role: UserRole.USER,
      tier: UserTier.TEAM,
      isTwoFactorEnabled: false,
      stripeCustomerId: '12',
      stripeSubscriptionId: '123'
    }

    prismaMock.user.create.mockResolvedValue(user)

    await expect(
      createUser('Rich', 'hello@prisma.io', 'password')
    ).resolves.toEqual(user)
  })

  it('should update a user by id', async () => {
    const user = {
      id: '123',
      name: 'John',
      email: 'hello@prisma.io',
      emailVerified: null,
      image: null,
      password: null,
      role: UserRole.USER,
      tier: UserTier.FREE,
      isTwoFactorEnabled: false,
      stripeCustomerId: null,
      stripeSubscriptionId: null
    }

    prismaMock.user.update.mockResolvedValue(user)

    await expect(
      updateUserById(user.id, {
        name: 'John'
      })
    ).resolves.toEqual({ ...user, name: 'John' })
  })
})
