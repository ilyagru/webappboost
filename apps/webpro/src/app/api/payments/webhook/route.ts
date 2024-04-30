import { stripeServerClient } from '@webpro/lib/payments'
import { headers } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'
import {
  UserTier,
  updateUserByCustomerId,
  updateUserById
} from '@webappboost/database'
import { sendgridEmailClient } from '@webpro/lib/emails'

export async function POST(req: NextRequest) {
  const body = await req.text()
  // Learn more: verify events are sent from Stripe  — https://stripe.com/docs/webhooks#verify-events.
  const signature = headers().get('stripe-signature')

  if (!signature) {
    return NextResponse.json(
      { error: 'Stripe signature is missing.' },
      { status: 500 }
    )
  }

  return stripeServerClient.onWebhook(
    body,
    signature,
    process.env.STRIPE_WEBHOOK_SECRET,
    async (event) => {
      switch (event.type) {
        // This is called when the user pays for their subscription.
        case 'checkout.session.completed': {
          if (!event.data.object.subscription) {
            return NextResponse.json(
              { error: 'Stripe subscription is missing.' },
              { status: 500 }
            )
          }

          if (!event.data.object.customer_email) {
            return NextResponse.json(
              { error: 'Stripe customer email is missing.' },
              { status: 500 }
            )
          }

          if (!event.data.object.customer) {
            return NextResponse.json(
              { error: 'Stripe customer is missing.' },
              { status: 500 }
            )
          }

          if (!event.data.object.metadata) {
            throw new Error('Stripe metadata is missing.')
          }

          if (!event.data.object.metadata.userId) {
            return NextResponse.json(
              { error: 'Unauthorized.' },
              { status: 401 }
            )
          }

          // Upgrade user on successful payment.
          await updateUserById(event.data.object.metadata.userId, {
            tier: event.data.object.metadata.tier as UserTier,
            stripeSubscriptionId: event.data.object.subscription as string,
            stripeCustomerId: event.data.object.customer as string
          })

          // Send thank you email.
          await sendgridEmailClient.sendNewSubscriptionEmail(
            'Thank you for your purchase',
            // This email is prefilled from the User object.
            event.data.object.customer_email
          )

          return NextResponse.json(
            { success: 'Checkout is successful.' },
            { status: 200 }
          )
        }

        // This is called when the user updates user's subscription is deleted in the Billing Portal.
        case 'customer.subscription.deleted': {
          if (!event.data.object.metadata) {
            return NextResponse.json(
              { error: 'Missing event metadata' },
              { status: 500 }
            )
          }

          // Update the user's tier.
          const user = await updateUserByCustomerId(
            event.data.object.customer as string,
            {
              tier: UserTier.FREE,
              stripeSubscriptionId: null
            }
          )

          if (!user.email) {
            throw new Error('User email is missing.')
          }

          // Send cancel email.
          await sendgridEmailClient.sendSubscriptionCancelEmail(
            'Your subscription udpdate',
            user.email
          )

          return NextResponse.json(
            { success: 'Subscription cancellation is successful.' },
            { status: 200 }
          )
        }

        default:
          return NextResponse.json({ success: 'Success.' }, { status: 200 })
      }
    }
  )
}
