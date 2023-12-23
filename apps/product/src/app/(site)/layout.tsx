import * as React from 'react'
import Header from '@product/components/landing-page/landing-header'
import Footer from '@product/components/landing-page/landing-footer'
import CookieConsentBanner from '@product/components/cookie-consent-banner'

type SiteRootLayoutProps = {
  children: React.ReactNode
}

export default function SiteRootLayout({ children }: SiteRootLayoutProps) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <CookieConsentBanner />
    </>
  )
}
