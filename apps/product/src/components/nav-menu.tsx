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
import Link from 'next/link'
import React, { useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import ThemeToggle from '@product/components/theme-toggle'
import AppName from '@product/components/app-name'

const navItems = [
  {
    title: 'Features',
    href: '/#features'
  },
  {
    title: 'Pricing',
    href: '/#pricing'
  },
  { title: 'Blog', href: '/blog' },
  { title: 'Documentation', href: '/docs' }
]

const mobileNavItems = [
  {
    title: 'Features',
    href: '/#features'
  },
  {
    title: 'Pricing',
    href: '/#pricing'
  },
  { title: 'FAQ', href: '/#faq' },
  { title: 'Blog', href: '/blog' },
  { title: 'Documentation', href: '/docs' },
  { title: 'Get notified', href: '/#contact' }
]

export default function NavMenu() {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  return (
    <>
      <nav className="hidden gap-12 lg:flex">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="hover:text-primary text-muted-foreground font-semibold transition duration-100"
          >
            {item.title}
          </Link>
        ))}
      </nav>

      <div className="hidden space-x-3 lg:flex">
        <Button asChild>
          <Link href="/#pricing">Try demo</Link>
        </Button>
        <ThemeToggle />
      </div>

      <Sheet open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetTrigger asChild className="lg:hidden">
          <Button variant="outline" type="button" className="">
            <span className="sr-only">Toggle Menu</span>
            <Icons.MenuIcon className="mr-2 h-4 w-4" />
            Menu
          </Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader className="ml-4 text-left">
            <SheetTitle>
              <AppName />
            </SheetTitle>
          </SheetHeader>

          <div className="mt-10">
            <div className="space-y-4">
              <nav className="space-y-1">
                {mobileNavItems.map((item) => {
                  const isActive = pathname?.includes(item.href)

                  return (
                    <Button
                      variant={isActive ? 'secondary' : 'ghost'}
                      className={classNames('w-full justify-start px-4')}
                      size="lg"
                      asChild
                      key={item.href}
                    >
                      <Link
                        href={item.href}
                        onClick={(event) => {
                          event.preventDefault()
                          router.push(item.href)
                          setMobileMenuOpen(false)
                        }}
                      >
                        {item.title}
                      </Link>
                    </Button>
                  )
                })}
              </nav>

              <div className="flex justify-end space-x-3">
                <ThemeToggle className="shrink-0" />
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}
