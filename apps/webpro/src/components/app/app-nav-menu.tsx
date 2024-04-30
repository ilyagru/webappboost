'use client'

import { Link, usePathname } from '@webpro/lib/intl'
import { Badge, Icons, classNames } from '@webappboost/ui'

const APP_NAV_LINKS = [
  { title: 'Dashboard', href: '/dashboard', Icon: Icons.HomeIcon },
  { title: 'AI', href: '/ai', Icon: Icons.BotIcon },
  {
    title: 'Orders',
    href: '#',
    Icon: Icons.ShoppingCartIcon,
    hasBadge: true,
    disabled: true
  },
  {
    title: 'Products',
    href: '#',
    Icon: Icons.PackageIcon,
    disabled: true
  },
  { title: 'Billing', href: '/billing', Icon: Icons.CreditCardIcon }
]

type AppNavMenuProps = {
  className?: string
}

export default function AppNavMenu({ className }: AppNavMenuProps) {
  const pathname = usePathname()

  return (
    <nav className={className}>
      {APP_NAV_LINKS.map((link) => {
        const isActive = link.href === pathname

        return (
          <Link
            key={link.title}
            href={link.href}
            className={classNames(
              ' text-muted-foreground hover:text-primary flex items-center gap-3 rounded-lg px-3 py-2 transition-all',
              { 'text-primary bg-muted': isActive }
            )}
          >
            <link.Icon className="h-4 w-4" />
            {link.title}
            {link.hasBadge && (
              <Badge className="ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full">
                6
              </Badge>
            )}
          </Link>
        )
      })}
    </nav>
  )
}
