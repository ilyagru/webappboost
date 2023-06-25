'use client'

import { ReactNode } from 'react'
import { ThemeProvider } from 'next-themes'

type Props = {
  children: ReactNode
}

export default function Providers({ children }: Props) {
  return (
    <ThemeProvider enableSystem={false} attribute="class">
      {children}
    </ThemeProvider>
  )
}
