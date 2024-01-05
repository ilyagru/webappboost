declare namespace NodeJS {
  interface ProcessEnv {
    NODE_ENV: string

    // Stripe
    STRIPE_BASIC_TIER_PRICE_ID: string
    STRIPE_PRO_TIER_PRICE_ID: string
    STRIPE_ACTIVE_PROMOCODE: string
  }
}
