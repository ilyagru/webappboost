import { ReactNode } from 'react'
import Header from '@product/components/landing-page/landing-header'
import Footer from '@product/components/landing-page/landing-footer'
import CookieConsentBanner from '@product/components/cookie-consent-banner'
import IntlClientProvider from '@product/components/intl-provider'

type SiteRootLayoutProps = {
  children: ReactNode
}

export default function SiteRootLayout({ children }: SiteRootLayoutProps) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <IntlClientProvider>
        <CookieConsentBanner />
      </IntlClientProvider>
    </>
  )
}
