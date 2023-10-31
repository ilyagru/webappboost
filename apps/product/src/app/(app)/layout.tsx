import * as React from 'react'
import Image from 'next/image'
import logoImage from '@product/public/icons/icon-192x192.png'
import config from '@product/config'

type AppRootLayoutProps = {
  children: React.ReactNode
}

export default function AppRootLayout({ children }: AppRootLayoutProps) {
  return (
    <div className="h-screen">
      <div className=" h-full flex-col md:flex">
        <header className="border-b">
          <div className="container flex h-16 items-center">
            <Image
              alt={`${config.appName} logo`}
              src={logoImage}
              width={32}
              height={32}
              placeholder="blur"
            />
          </div>
        </header>
        <main className="container">{children}</main>
      </div>
      <footer />
    </div>
  )
}
