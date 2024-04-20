import * as React from 'react'
import Header from '@webbasic/components/landing-page/landing-header'
import Footer from '@webbasic/components/landing-page/landing-footer'
import Banner from '@webbasic/components/banner'

type SiteRootLayoutProps = {
  children: React.ReactNode
}

export default function SiteRootLayout({ children }: SiteRootLayoutProps) {
  return (
    <>
      <Banner />
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  )
}
