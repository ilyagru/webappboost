'use server'

import { signIn } from '@webpro/lib/auth'
import { DEFAULT_SIGNIN_REDIRECT } from '@webpro/lib/auth-config'

export const signInWithAction = async (
  provider: 'google' | 'github',
  callbackUrl?: string | null
) => {
  await signIn(provider, {
    callbackUrl: callbackUrl ?? DEFAULT_SIGNIN_REDIRECT
  })
}
