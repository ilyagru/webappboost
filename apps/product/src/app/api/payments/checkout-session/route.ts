import { stripeServerClient } from '@product/lib/payments'
import { NextResponse, NextRequest } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const tier = formData.get('tier')

    if (tier) {
      const isBasicTier = tier === 'basic'
      const isProTier = tier === 'pro'

      const redirectUrl = await stripeServerClient.createCheckoutSession({
        success_url: `${req.nextUrl.origin}/thank-you`,
        cancel_url: `${req.nextUrl.origin}/?purchased=false`,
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

      if (redirectUrl) {
        return NextResponse.redirect(redirectUrl, 303)
      }
    } else {
      return NextResponse.json(
        { success: false, message: 'Tier type is missing' },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { success: false, message: 'Unable to create a checkout session' },
      { status: 500 }
    )
  } catch (error) {
    return NextResponse.json(
      { success: false, message: (error as Error).message },
      { status: 500 }
    )
  }
}
