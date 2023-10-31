import { uiUtils } from '@webappboost/ui'
import config from '@product/config'
import Link from 'next/link'
import AppLogo from '@product/components/logos/app-logo'

type AppNameProps = {
  className?: string
}

export default function AppName({ className }: AppNameProps) {
  return (
    <Link
      href="/"
      className={uiUtils.cn(
        'text-foreground inline-flex items-center gap-2 text-lg font-black md:text-xl',
        className
      )}
      aria-label="logo"
    >
      <AppLogo className="w-12" />
      {config.appName?.toUpperCase()}
    </Link>
  )
}
