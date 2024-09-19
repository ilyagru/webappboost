'use client'

import { HTMLAttributes, useTransition } from 'react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Button,
  classNames
} from '@webappboost/ui'
import { useLocale } from 'next-intl'
import { Locale, LOCALES } from '@webappboost/intl'
import { usePathname, useRouter } from '@webpro/lib/intl'

interface Props extends HTMLAttributes<HTMLButtonElement> {}

export default function LanguageToggle({ className }: Props) {
  const [, startTransition] = useTransition()
  const currentLocale = useLocale()
  const router = useRouter()
  const pathname = usePathname()

  const setLanguage = (newLocale: Locale) => {
    startTransition(() => {
      router.replace(pathname, { locale: newLocale })
    })
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className={classNames('relative', className)}
        >
          {currentLocale.toLocaleUpperCase()}
          <span className="sr-only">Toggle language</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {LOCALES.map((locale) => (
          <DropdownMenuItem key={locale} onClick={() => setLanguage(locale)}>
            {locale.toLocaleUpperCase()}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
