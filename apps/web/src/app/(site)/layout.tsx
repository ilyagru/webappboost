import * as React from 'react'
import { Small } from '@nextcdkturborepo/ui'
import Header from '@web/components/header'

type Props = {
  children: React.ReactNode
}

export default function SiteRootLayout({ children }: Props) {
  return (
    <>
      <Header />
      <main className="container mt-8">{children}</main>
      <footer className="container mt-8 flex items-center justify-between">
        <Small>
          By{' '}
          <a
            href="https://github.com/ilyagru"
            className="underline underline-offset-4"
          >
            Ilya Gruzhevski
          </a>
        </Small>
      </footer>
    </>
  )
}
