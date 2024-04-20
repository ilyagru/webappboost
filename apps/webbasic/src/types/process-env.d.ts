declare namespace NodeJS {
  interface ProcessEnv {
    // App
    APP_NAME: string
    APP_URL: string

    // Sanity CMS
    NEXT_PUBLIC_SANITY_PROJECT_ID: string
    NEXT_PUBLIC_SANITY_DATASET: string
    SANITY_API_READ_TOKEN: string
  }
}
