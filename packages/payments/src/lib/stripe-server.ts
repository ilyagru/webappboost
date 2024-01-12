import Stripe from 'stripe'
import { Tier } from '../types'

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
    callback: (customerEmail: string, tier: Tier) => Promise<void>
  ) {
    const event = this.client.webhooks.constructEvent(body, signature, secret)
    // TODO: remove console
    console.log('stripe-server: event type', event.type)

    switch (event.type) {
      case 'checkout.session.completed':
        console.log('stripe-server: checkout.session.completed event')

        if (!event.data.object.customer_details?.email) {
          throw new Error(`Missing user email, ${event.id}`)
        }

        console.log(
          'stripe-server: email and tier',
          event.data.object.customer_details?.email,
          event.data.object.metadata?.tier
        )

        await callback(
          event.data.object.customer_details?.email,
          event.data.object.metadata?.tier as Tier
        )
        break

      default:
        break
    }

    console.log('stripe-server: onCheckoutSessionComplete end')
  }
}

export { StripeServerClient }
