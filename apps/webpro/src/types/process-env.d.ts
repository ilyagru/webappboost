declare namespace NodeJS {
  interface ProcessEnv {
    // App
    APP_NAME: string
    APP_URL: string

    // Google
    NEXT_PUBLIC_GOOGLE_TAG_MANAGER_CONTAINER_ID: string

    // Sendgrid emails
    SENDGRID_API_KEY: string
    SENDGRID_LIST_ID: string

    // Sanity CMS
    NEXT_PUBLIC_SANITY_PROJECT_ID: string
    NEXT_PUBLIC_SANITY_DATASET: string
    SANITY_API_READ_TOKEN: string

    // Stripe
    NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: string
    STRIPE_SECRET_KEY: string
    STRIPE_WEBHOOK_SECRET: string
    STRIPE_TEAM_TIER_PRICE_ID: string
    STRIPE_ENTERPRISE_TIER_PRICE_ID: string

    // Prisma
    PRISMA_MONGODB_DATABASE_URL: string

    // next-auth
    AUTH_SECRET: string
    GOOGLE_CLIENT_ID: string
    GOOGLE_CLIENT_SECRET: string

    // AI
    OPENAI_API_KEY: string
  }
}
