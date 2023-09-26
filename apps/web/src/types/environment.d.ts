declare namespace NodeJS {
  interface ProcessEnv {
    APP_NAME: string
    APP_URL: string

    VERCEL_ENV: string
    NEXT_TELEMETRY_DISABLED: string
  }
}
