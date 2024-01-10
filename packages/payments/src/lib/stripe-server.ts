import Stripe from 'stripe'
import { Tier } from '../types'

export class StripeServerClient {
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

  onCheckoutSessionComplete(
    body: string,
    signature: string,
    secret: string,
    callback: (customerEmail: string, tier: Tier) => void
  ) {
    const event = this.client.webhooks.constructEvent(body, signature, secret)

    switch (event.type) {
      case 'checkout.session.completed':
        if (!event.data.object.customer_details?.email) {
          throw new Error(`Missing user email, ${event.id}`)
        }

        callback(
          event.data.object.customer_details?.email,
          event.data.object.metadata?.tier as Tier
        )
        break

      default:
        break
    }
  }
}
