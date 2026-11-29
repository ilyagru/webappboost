declare namespace NodeJS {
  interface ProcessEnv {
    NODE_ENV: string

    // Sanity CMS
    NEXT_PUBLIC_SANITY_PROJECT_ID: string
    NEXT_PUBLIC_SANITY_DATASET: string
  }
}
