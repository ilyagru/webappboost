import { StripeServerClient, StripeClient } from '@webappboost/payments'

const stripeServerClient = new StripeServerClient(process.env.STRIPE_SECRET_KEY)

async function initStripeClient() {
  await StripeClient.load(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
}

export { stripeServerClient, initStripeClient }
