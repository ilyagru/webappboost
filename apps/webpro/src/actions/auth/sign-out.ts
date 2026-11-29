'use server'

import { signOut } from '@webpro/lib/auth'

export const signOutAction = async () => {
  await signOut({ redirectTo: '/' })
}
