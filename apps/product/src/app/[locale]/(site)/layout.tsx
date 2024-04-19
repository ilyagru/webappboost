import { ReactNode } from 'react'
import Header from '@product/components/landing-page/landing-header'
import Footer from '@product/components/landing-page/landing-footer'
import CookieConsentBanner from '@product/components/cookie-consent-banner'
import IntlClientProvider from '@product/components/intl-provider'
import { setRequestLocale } from '@product/lib/intl'

type SiteRootLayoutProps = {
  children: ReactNode
  params: { locale: string }
}

export default function SiteRootLayout({
  children,
  params: { locale }
}: SiteRootLayoutProps) {
  setRequestLocale(locale)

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
