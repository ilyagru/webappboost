declare namespace NodeJS {
  interface ProcessEnv {
    APP_NAME: string
    APP_URL: string

    VERCEL_ENV: string

    SENDGRID_API_KEY: string
    SENDGRID_LIST_ID: string
  }
}
