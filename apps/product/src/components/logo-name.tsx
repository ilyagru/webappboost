import { classNames } from '@webappboost/ui'
import config from '@product/config'
import { Link } from '@product/lib/intl'
import AppLogo from '@product/components/logos/app-logo'

type LogoNameProps = {
  className?: string
}

export default function LogoName({ className }: LogoNameProps) {
  const appName = config.appName?.toUpperCase()

  return (
    <Link
      href="/"
      className={classNames(
        'text-foreground inline-flex items-center gap-2 text-lg font-black md:text-xl',
        className
      )}
      aria-label={`${appName} logo`}
    >
      <AppLogo className="w-12" />
      {appName}
    </Link>
  )
}
