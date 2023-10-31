import * as React from 'react'
import Header from '@product/components/header'
import Footer from '@product/components/footer'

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
