import config from '@product/config'
import { useId } from 'react'

type AppLogoProps = {
  className?: string
}

export default function AppLogo({ className }: AppLogoProps) {
  const id = useId()
  const logoId = `app-logo-${id}`

  return (
    <svg
      width="40"
      height="22"
      viewBox="0 0 40 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-labelledby={logoId}
      className={className}
    >
      <title id={logoId}>{`${config.appName} logo`}</title>
      <g clipPath="url(#clip0_14_2)">
        <g clipPath="url(#clip1_14_2)">
          <path
            d="M39.4087 20.4602C39.306 19.4042 39.174 18.3262 39.0127 17.2262C38.6719 13.5878 37.4073 10.0967 35.3387 7.08418C30.4767 1.16618 25.0207 3.01418 20.2247 7.61218C18.7537 9.0586 17.407 10.6261 16.1987 12.2982"
            stroke="currentColor"
            strokeWidth="2"
            strokeMiterlimit="10"
            strokeLinecap="round"
          />
          <path
            d="M39.4526 20.4602C38.5946 20.2842 26.5826 16.5222 16.2206 12.3642C7.42064 8.86621 -0.0813583 5.10421 1.12864 2.97021C2.62464 0.308211 11.4686 3.54221 20.2686 7.61221C28.6946 11.5282 37.1206 16.2142 39.0566 17.2262L39.3646 17.3802"
            stroke="currentColor"
            strokeWidth="2"
            strokeMiterlimit="10"
          />
          <path
            d="M23 5.5L20 7.5L38.5 17V15L38 12.5L37 10.5L36 8.5L35 7L33.5 5.5L32.5 4.5L31.5 4L30.5 3.5H28.5L25.5 4L23 5.5Z"
            fill="currentColor"
          />
          <path
            d="M7.5 2.5L3 2H1.5L1 3V4L1.5 4.5L4 6.5L7.5 8.5L11.5 10.5L16 12.5L18.5 9.5L19 8.5L20 7.5L17 6L13 4.5L7.5 2.5Z"
            fill="currentColor"
          />
          <path
            d="M20 7.5L17 6L13 4.5L7.5 2.5L3 2H1.5L1 3V4L1.5 4.5L4 6.5L7.5 8.5L11.5 10.5L16 12.5L18.5 9.5L19 8.5L20 7.5ZM20 7.5L23 5.5L25.5 4L28.5 3.5H30.5L31.5 4L32.5 4.5L33.5 5.5L35 7L36 8.5L37 10.5L38 12.5L38.5 15V17L20 7.5Z"
            stroke="currentColor"
          />
          <path
            d="M16 12.5L21.5 14.5L27 16.5L31.5 18L35 19L38 20L39 20.5V17.5L38 16L22.5 8.5L20.5 7.5L16 12.5Z"
            fill="currentColor"
            stroke="currentColor"
          />
        </g>
      </g>
      <defs>
        <clipPath id="clip0_14_2">
          <rect width="40" height="22" fill="currentColor" />
        </clipPath>
        <clipPath id="clip1_14_2">
          <rect
            width="40"
            height="40"
            fill="currentColor"
            transform="translate(0 -9)"
          />
        </clipPath>
      </defs>
    </svg>
  )
}

AppLogo.displayName = 'App logo'
