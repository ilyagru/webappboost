import { ThemeProvider } from 'next-themes'
import { AppProps } from 'next/app'
import { Suspense } from 'react'
import AnalyticsScripts from '@product/components/analytics-scripts'
import { VercelAnalytics } from '@webappboost/analytics'

import '@webappboost/ui/src/styles/globals.css'

function PagesApp({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider enableSystem attribute="class">
      <Component {...pageProps} />

      <Suspense>
        <AnalyticsScripts />
      </Suspense>
      <VercelAnalytics />
    </ThemeProvider>
  )
}

export default PagesApp
