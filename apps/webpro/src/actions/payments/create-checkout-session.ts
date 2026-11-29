'use server'

import config from '@webpro/config'
import { stripeServerClient } from '@webpro/lib/payments'
import { CheckoutSessionSchema } from '@webpro/lib/schemas'
import { UserTier } from '@webappboost/database'
import { redirect } from 'next/navigation'
import { z } from 'zod'
import { getCurrentUser } from '@webpro/lib/auth'

export async function createCheckoutSessionAction(
  values: z.infer<typeof CheckoutSessionSchema>
) {
  const validatedFields = CheckoutSessionSchema.safeParse(values)

  if (!validatedFields.success) {
    return { error: 'Invalid checkout values.' }
  }

  const { tier } = validatedFields.data

  const user = await getCurrentUser()

  if (!user?.id || !user.email) {
    return { error: 'Unauthorised.' }
  }

  const isTeamTier = tier === UserTier.TEAM
  const isEnterpriseTier = tier === UserTier.ENTERPRISE

  const redirectUrl = await stripeServerClient.createCheckoutSession({
    success_url: `${config.siteUrl}/billing?purchased=true`,
    cancel_url: `${config.siteUrl}/billing?purchased=false`,
    customer_email: user.email,
    line_items: [
      ...(isTeamTier
        ? [{ price: process.env.STRIPE_TEAM_TIER_PRICE_ID, quantity: 1 }]
        : []),
      ...(isEnterpriseTier
        ? [{ price: process.env.STRIPE_ENTERPRISE_TIER_PRICE_ID, quantity: 1 }]
        : [])
    ],
    metadata: {
      tier,
      userId: user.id
    }
  })

  if (!redirectUrl) {
    return { error: 'Unable to create a checkout session.' }
  }

  return redirect(redirectUrl)
}
