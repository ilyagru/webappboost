import { Stripe, loadStripe } from '@stripe/stripe-js'

// Delay Stripe loading - learn more: https://vercel.com/guides/getting-started-with-nextjs-typescript-stripe

let stripePromise: Promise<Stripe | null>

const getStripe = (publishableKey: string) => {
  if (!stripePromise) {
    stripePromise = loadStripe(publishableKey)
  }
  return stripePromise
}

export default getStripe

export class StripeClient {
  static async load(publishableKey: string) {
    await getStripe(publishableKey)
  }
}
