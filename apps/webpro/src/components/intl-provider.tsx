import { NextIntlClientProvider, useMessages } from 'next-intl'
import { ReactNode } from 'react'

type IntlClientProviderProps = {
  children: ReactNode
}

/**
 * next-intl provider for wrapping client components using translations.
 * Learn more: https://next-intl-docs.vercel.app/docs/environments/server-client-components
 */
export default function IntlClientProvider({
  children
}: IntlClientProviderProps) {
  const messages = useMessages()

  return (
    <NextIntlClientProvider messages={messages}>
      {children}
    </NextIntlClientProvider>
  )
}
