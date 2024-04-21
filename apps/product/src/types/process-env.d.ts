declare namespace NodeJS {
  interface ProcessEnv {
    // App
    APP_NAME: string
    APP_URL: string

    // Google
    NEXT_PUBLIC_GOOGLE_TAG_MANAGER_CONTAINER_ID: string

    // Sendgrid emails
    SENDGRID_API_KEY: string
    SENDGRID_NEWSLETTER_LIST_ID: string
    SENDGRID_BASIC_BUNDLE_CUSTOMERS_LIST_ID: string
    SENDGRID_PRO_BUNDLE_CUSTOMERS_LIST_ID: string

    // Sanity CMS
    NEXT_PUBLIC_SANITY_PROJECT_ID: string
    NEXT_PUBLIC_SANITY_DATASET: string
    SANITY_API_READ_TOKEN: string

    // Stripe
    NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: string
    STRIPE_SECRET_KEY: string
    STRIPE_WEBHOOK_SECRET: string
    STRIPE_BASIC_TIER_PRICE_ID: string
    STRIPE_PRO_TIER_PRICE_ID: string
    STRIPE_ACTIVE_PROMOCODE: string
    BASIC_TIER_DOWNLOAD_URL: string
    PRO_TIER_DOWNLOAD_URL: string

    // Prisma
    PRISMA_MONGODB_DATABASE_URL: string

    // next-auth
    AUTH_SECRET: string
    GOOGLE_CLIENT_ID: string
    GOOGLE_CLIENT_SECRET: string

    // AI
    OPENAI_API_KEY: string

    // Product
    PRODUCT_BUNDLE_SERVICE_URL: string
    PRODUCT_BUNDLE_SERVICE_API_TOKEN: string
    SENDGRID_DOWNLOAD_URL_TEMPLATE_ID: string
    SENDGRID_UNSUBSCRIBE_GROUP_ID: string
    SENDGRID_UNSUBSCRIBE_GROUP_ID_2: string
  }
}
