import { User, UserRole } from '@prisma/client'
import { createUser, updateUserById } from './user'
import { prismaMock } from '../../__mocks__/prisma'

describe('User', () => {
  test('should create a new user', async () => {
    const user: User = {
      id: '123',
      name: 'Rich',
      email: 'hello@prisma.io',
      emailVerified: null,
      image: null,
      password: null,
      role: UserRole.USER,
      isTwoFactorEnabled: false
    }

    prismaMock.user.create.mockResolvedValue(user)

    await expect(
      createUser('Rich', 'hello@prisma.io', 'password')
    ).resolves.toEqual(user)
  })

  test('should update a user by id', async () => {
    const user = {
      id: '123',
      name: 'John',
      email: 'hello@prisma.io',
      emailVerified: null,
      image: null,
      password: null,
      role: UserRole.USER,
      isTwoFactorEnabled: false
    }

    prismaMock.user.update.mockResolvedValue(user)

    await expect(
      updateUserById(user.id, {
        name: 'John'
      })
    ).resolves.toEqual({ ...user, name: 'John' })
  })
})
