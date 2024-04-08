'use server'

import config from '@product/config'
import { stripeServerClient } from '@product/lib/payments'
import { CheckoutSessionSchema } from '@product/lib/schemas'
import { Tier } from '@webappboost/payments'
import { redirect } from 'next/navigation'
import { z } from 'zod'

export async function createCheckoutSessionAction(
  values: z.infer<typeof CheckoutSessionSchema>
) {
  const validatedFields = CheckoutSessionSchema.safeParse(values)

  if (!validatedFields.success) {
    return { error: 'Invalid tier.' }
  }

  const { tier } = validatedFields.data

  const isBasicTier = tier === Tier.Basic
  const isProTier = tier === Tier.Pro

  const redirectUrl = await stripeServerClient.createCheckoutSession({
    success_url: `${config.siteUrl}/thank-you`,
    cancel_url: `${config.siteUrl}/?purchased=false`,
    line_items: [
      ...(isBasicTier
        ? [{ price: process.env.STRIPE_BASIC_TIER_PRICE_ID, quantity: 1 }]
        : []),
      ...(isProTier
        ? [{ price: process.env.STRIPE_PRO_TIER_PRICE_ID, quantity: 1 }]
        : [])
    ],
    discounts: [
      ...(isProTier
        ? [{ promotion_code: process.env.STRIPE_ACTIVE_PROMOCODE }]
        : [])
    ],
    billing_address_collection: isProTier ? 'required' : 'auto',
    tax_id_collection: {
      enabled: isProTier
    },
    metadata: {
      tier: tier.toString()
    }
  })

  if (!redirectUrl) {
    return { error: 'Unable to create a checkout session.' }
  }

  return redirect(redirectUrl)
}
