import * as React from 'react'
import Header from '@web/components/header'
import Footer from '@web/components/footer'

type SiteRootLayoutProps = {
  children: React.ReactNode
}

export default function SiteRootLayout({ children }: SiteRootLayoutProps) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  )
}
