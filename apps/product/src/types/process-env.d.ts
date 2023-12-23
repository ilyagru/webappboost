declare namespace NodeJS {
  interface ProcessEnv {
    // App
    APP_NAME: string
    APP_URL: string
    NEXT_PUBLIC_BASIC_BUNDLE_DEMO_URL: string

    // Google
    NEXT_PUBLIC_GOOGLE_TAG_MANAGER_CONTAINER_ID: string

    // Sendgrid emails
    SENDGRID_API_KEY: string
    SENDGRID_LIST_ID: string

    // Sanity CMS
    NEXT_PUBLIC_SANITY_PROJECT_ID: string
    NEXT_PUBLIC_SANITY_DATASET: string
    SANITY_API_READ_TOKEN: string
  }
}
