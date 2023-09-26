import * as React from 'react'
import Link from 'next/link'
import { Button, H1, Small } from '@nextcdkturborepo/ui'
import ThemeToggle from '@web/components/theme-toggle'
import config from '@web/config'

type Props = {
  children: React.ReactNode
}

export default function SiteRootLayout({ children }: Props) {
  return (
    <>
      <header className="container mt-8 flex items-center justify-between">
        <H1>Welcome to {config.title}</H1>
        <div className="flex">
          <ThemeToggle className="mr-2" />
          <Button asChild>
            <Link href="/dashboard">Log in</Link>
          </Button>
        </div>
      </header>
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
