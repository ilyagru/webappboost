import { H1, Small } from '@nextcdkturborepo/ui'
import ThemeToggle from '@web/components/ThemeToggle'
import config from '@web/config'

export default function IndexPage() {
  return (
    <>
      <header className="container mt-8 flex items-center justify-between">
        <H1>Welcome to {config.title}</H1>
        <ThemeToggle />
      </header>
      <main />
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
