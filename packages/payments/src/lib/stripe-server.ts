import Stripe from 'stripe'

// Learn more: https://docs.stripe.com/api

class StripeServerClient {
  constructor(apiKey: string) {
    this.client = new Stripe(apiKey, { telemetry: false })
  }

  private client: Stripe

  async createCheckoutSession(params: Stripe.Checkout.SessionCreateParams) {
    const session = await this.client.checkout.sessions.create({
      mode: 'subscription',
      billing_address_collection: 'auto',
      tax_id_collection: {
        enabled: true
      },
      automatic_tax: { enabled: true },
      ...params
    })

    return session.url
  }

  async createBillingPortal({
    customerId,
    returnUrl
  }: {
    customerId: string
    returnUrl: string
  }) {
    const configuration = await this.client.billingPortal.configurations.create(
      {
        business_profile: { headline: 'Billing portal' },
        features: {
          invoice_history: { enabled: true },
          payment_method_update: { enabled: true },
          customer_update: {
            enabled: true,
            allowed_updates: ['address', 'name']
          },
          subscription_cancel: {
            enabled: true,
            mode: 'at_period_end'
          }
        }
      }
    )

    return this.client.billingPortal.sessions.create({
      configuration: configuration.id,
      return_url: returnUrl,
      customer: customerId
    })
  }

  async getUserSubscriptionById(subscriptionId: string) {
    return this.client.subscriptions.retrieve(subscriptionId)
  }

  onWebhook(
    body: string,
    signature: string,
    secret: string,
    callback: (event: Stripe.Event) => Promise<Response>
  ) {
    const event = this.client.webhooks.constructEvent(body, signature, secret)

    return callback(event)
  }
}

export { StripeServerClient }
