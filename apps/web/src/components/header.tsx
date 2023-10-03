import config from '@web/config'

import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@nextcdkturborepo/ui'
import ThemeToggle from '@web/components/theme-toggle'

function Header() {
  return (
    <header className="container mt-8 flex items-center justify-between">
      <nav>
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-foreground flex items-center py-4 pr-6 font-bold"
          >
            <Image
              alt="nextcdkturborepo logo"
              src="/icons/icon-192x192.png"
              width={32}
              height={32}
              className="mr-2"
            />
            {config.appName}
          </Link>
        </div>
      </nav>
      <div className="flex shrink-0">
        <ThemeToggle className="mr-2" />
        <Button asChild>
          <Link href="/dashboard">Log in</Link>
        </Button>
      </div>
    </header>
  )
}

export default Header
