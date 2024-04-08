'use server'

import { signOut } from '@product/lib/auth'

export const signOutAction = async () => {
  await signOut({ redirectTo: '/' })
}
