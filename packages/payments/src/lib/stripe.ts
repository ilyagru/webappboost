import { loadStripe } from '@stripe/stripe-js'

export class StripeClient {
  static load(publishableKey: string) {
    loadStripe(publishableKey)
  }
}
