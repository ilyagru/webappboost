'use client'

import {
  Button,
  Icons,
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  classNames
} from '@webappboost/ui'
import { Link, usePathname, useRouter } from '@webpro/lib/intl'
import React, { useState } from 'react'
import ThemeToggle from '@webpro/components/theme-toggle'
import LanguageToggle from '@webpro/components/language-toggle'
import LogoName from '@webpro/components/logo-name'
import { NestedKeyOf, useTranslations } from 'next-intl'
import { Locale } from '@webappboost/intl'

const NAV_LINKS: {
  titleKey: NestedKeyOf<IntlMessages['Site']['Header']>
  href: string
  locale?: Locale
}[] = [
  { titleKey: 'featuresNavItem', href: '/#features' },
  { titleKey: 'pricingNavItem', href: '/#pricing' },
  { titleKey: 'blogNavItem', href: '/blog' }
] as const

const MOBILE_NAV_LINKS: {
  titleKey: NestedKeyOf<IntlMessages['Site']['Header']>
  href: string
  locale?: Locale
}[] = [
  { titleKey: 'featuresNavItem', href: '/#features' },
  { titleKey: 'pricingNavItem', href: '/#pricing' },
  { titleKey: 'faqNavItem', href: '/#faq' },
  { titleKey: 'blogNavItem', href: '/blog' },
  { titleKey: 'signUpButton', href: '/auth/sign-up' }
] as const

export default function SiteNavMenu() {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()
  const t = useTranslations('Site.Header')

  return (
    <>
      <nav className="hidden gap-12 lg:flex">
        {NAV_LINKS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            locale={item.locale}
            className="hover:text-primary text-muted-foreground font-semibold transition duration-100"
          >
            {t(item.titleKey)}
          </Link>
        ))}
      </nav>

      <div className="hidden space-x-3 lg:flex">
        <Button asChild>
          <Link href="/auth/sign-up">{t('signUpButton')}</Link>
        </Button>
        <ThemeToggle />
        <LanguageToggle />
      </div>

      <Sheet open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetTrigger asChild className="lg:hidden">
          <Button variant="outline" type="button" className="">
            <span className="sr-only">{t('toggleMenuButton')}</span>
            <Icons.MenuIcon className="mr-2 h-4 w-4" />
            {t('menuTitle')}
          </Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader className="ml-4 text-left">
            <SheetTitle>
              <LogoName />
            </SheetTitle>
          </SheetHeader>

          <div className="mt-10">
            <div className="space-y-4">
              <nav className="space-y-1">
                {MOBILE_NAV_LINKS.map((item, index) => {
                  const isActive = pathname?.includes(item.href)

                  return (
                    <Button
                      variant={isActive ? 'secondary' : 'ghost'}
                      className={classNames('w-full justify-start px-4')}
                      size="lg"
                      asChild
                      // eslint-disable-next-line react/no-array-index-key
                      key={`${item.href}-${index}`}
                    >
                      <Link
                        href={item.href}
                        locale={item.locale}
                        onClick={(event) => {
                          event.preventDefault()
                          router.push(item.href)
                          setMobileMenuOpen(false)
                        }}
                      >
                        {t(item.titleKey)}
                      </Link>
                    </Button>
                  )
                })}
              </nav>

              <div className="flex justify-end space-x-3">
                <ThemeToggle className="shrink-0" />
                <LanguageToggle className="shrink-0" />
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}
