import { ReactNode } from 'react'
import Header from '@webpro/components/landing-page/landing-header'
import Footer from '@webpro/components/landing-page/landing-footer'
import CookieConsentBanner from '@webpro/components/cookie-consent-banner'
import IntlClientProvider from '@webpro/components/intl-provider'
import { setRequestLocale } from '@webpro/lib/intl'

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
