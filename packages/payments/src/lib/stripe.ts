import { Stripe } from '@stripe/stripe-js'
import { loadStripe } from '@stripe/stripe-js/pure'

// Learn more: https://docs.stripe.com/js

// Delay Stripe loading - learn more: https://vercel.com/guides/getting-started-with-nextjs-typescript-stripe

let stripePromise: Promise<Stripe | null>

const getStripe = (publishableKey: string) => {
  if (!stripePromise) {
    stripePromise = loadStripe(publishableKey)
  }
  return stripePromise
}

export class StripeClient {
  static async load(publishableKey: string) {
    await getStripe(publishableKey)
  }
}
