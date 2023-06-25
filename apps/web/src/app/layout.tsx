import { ReactNode } from 'react'
import Providers from '@web/lib/Providers'

import '@nextcdkturborepo/ui/src/styles/globals.css'

type Props = {
  children: ReactNode
}

export default function RootLayout({ children }: Props) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
