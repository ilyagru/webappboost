'use server'

import { getUserById } from '@webappboost/database'
import config from '@webpro/config'
import { getCurrentUser } from '@webpro/lib/auth'
import { stripeServerClient } from '@webpro/lib/payments'
import { redirect } from 'next/navigation'

export async function createBillingPortalSessionAction() {
  const user = await getCurrentUser()

  if (!user) {
    return { error: 'Unauthorized.' }
  }

  const dbUser = await getUserById(user.id)

  if (!dbUser) {
    return { error: 'Unauthorized.' }
  }

  if (!dbUser.stripeCustomerId) {
    return { error: 'User has not upgraded.' }
  }

  const session = await stripeServerClient.createBillingPortal({
    customerId: dbUser.stripeCustomerId,
    returnUrl: `${config.siteUrl}/billing`
  })

  if (!session.url) {
    return { error: 'Unable to create a billing portal session.' }
  }

  return redirect(session.url)
}
