import config from '@product/config'
import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang={config.locale}>
      <Head />
      <body className="bg-background font-sans antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
