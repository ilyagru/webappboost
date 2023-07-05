import * as React from 'react'
import Image from 'next/image'

type Props = {
  children: React.ReactNode
}

export default function AppRootLayout({ children }: Props) {
  return (
    <div className="h-screen">
      <div className=" h-full flex-col md:flex">
        <header className="border-b">
          <div className="container flex h-16 items-center">
            <Image
              alt="nextcdkturborepo logo"
              src="/icons/icon-192x192.png"
              width={32}
              height={32}
            />
          </div>
        </header>
        <main className="container">{children}</main>
      </div>
      <footer />
    </div>
  )
}
