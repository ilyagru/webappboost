import config from '@web-basic/config'
import { useId } from 'react'

type AppLogoProps = {
  className?: string
}

export default function AppLogo({ className }: AppLogoProps) {
  const id = useId()
  const logoId = `app-logo-${id}`

  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-labelledby={logoId}
      className={className}
    >
      <title id={logoId}>{`${config.appName} logo`}</title>
      <rect x="3" y="3" width="18" height="18" rx="2" fill="currentColor" />
    </svg>
  )
}

AppLogo.displayName = 'App logo'
