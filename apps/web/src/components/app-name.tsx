import { uiUtils } from '@nextcdkturborepo/ui'
import config from '@web/config'
import Link from 'next/link'
import AppLogo from '@web/components/logos/app-logo'

type AppNameProps = {
  className?: string
}

export default function AppName({ className }: AppNameProps) {
  return (
    <Link
      href="/"
      className={uiUtils.cn(
        'text-foreground inline-flex items-center gap-2.5 text-2xl font-bold md:text-3xl',
        className
      )}
      aria-label="logo"
    >
      <AppLogo className="w-12" />
      {config.appName}
    </Link>
  )
}
