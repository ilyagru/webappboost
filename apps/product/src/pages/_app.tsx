import { ThemeProvider } from 'next-themes'
import { AppProps } from 'next/app'

import '@webappboost/ui/src/styles/globals.css'

function PagesApp({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider enableSystem attribute="class">
      <Component {...pageProps} />
    </ThemeProvider>
  )
}

export default PagesApp
