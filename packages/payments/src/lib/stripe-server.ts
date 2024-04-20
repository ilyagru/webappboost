import Stripe from 'stripe'
import { Tier } from '../types'

// Learn more: https://docs.stripe.com/api

class StripeServerClient {
  constructor(apiKey: string) {
    this.client = new Stripe(apiKey, { telemetry: false })
  }

  private client: Stripe

  async createCheckoutSession(params: Stripe.Checkout.SessionCreateParams) {
    const session = await this.client.checkout.sessions.create({
      mode: 'payment',
      automatic_tax: { enabled: true },
      ...params
    })

    return session.url
  }

  async onCheckoutSessionComplete(
    body: string,
    signature: string,
    secret: string,
    onComplete: (customerEmail: string, tier: Tier) => Promise<void>
  ) {
    const event = this.client.webhooks.constructEvent(body, signature, secret)

    switch (event.type) {
      case 'checkout.session.completed':
        if (!event.data.object.customer_details?.email) {
          throw new Error(`Missing user email, ${event.id}`)
        }

        await onComplete(
          event.data.object.customer_details?.email,
          event.data.object.metadata?.tier as Tier
        )
        break

      default:
        break
    }
  }
}

export { StripeServerClient }
