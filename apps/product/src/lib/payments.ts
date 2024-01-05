import { StripeServerClient, StripeClient } from '@webappboost/payments'

const stripeServerClient = new StripeServerClient(process.env.STRIPE_SECRET_KEY)

function initStripeClient() {
  StripeClient.load(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
}

export { stripeServerClient, initStripeClient }
