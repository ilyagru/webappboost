import * as React from 'react'
import Header from '@web-basic/components/landing-sections/landing-header'
import Footer from '@web-basic/components/landing-sections/landing-footer'
import Banner from '@web-basic/components/banner'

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
