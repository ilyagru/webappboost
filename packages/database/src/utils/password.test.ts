import { hashPassword, comparePasswords } from './password'

describe('password utils', () => {
  it('should hash a password', async () => {
    expect(await hashPassword('password')).toBeDefined()
  })

  it('should compare passwords and match', async () => {
    const hashedPassword = await hashPassword('password123')

    await expect(
      comparePasswords('password123', hashedPassword)
    ).resolves.toBeTruthy()
  })

  it('should compare passwords and not match', async () => {
    const hashedPassword = await hashPassword('password123')

    await expect(
      comparePasswords('password456', hashedPassword)
    ).resolves.toBeFalsy()
  })
})
