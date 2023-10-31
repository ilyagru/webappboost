declare namespace NodeJS {
  interface ProcessEnv {
    APP_NAME: string
    APP_URL: string

    NEXT_PUBLIC_GOOGLE_TAG_MANAGER_CONTAINER_ID: string

    SENDGRID_API_KEY: string
    SENDGRID_LIST_ID: string
  }
}
