import { classNames } from '@webappboost/ui'

type GTMLogoProps = {
  className?: string
}

export default function GTMLogo({ className }: GTMLogoProps) {
  return (
    <div className="flex flex-row items-center justify-center">
      <svg
        aria-labelledby="google-tag-manager-logo"
        version="1.1"
        xmlns="http://www.w3.org/2000/svg"
        xmlnsXlink="http://www.w3.org/1999/xlink"
        x="0px"
        y="0px"
        viewBox="0 0 192 192"
        width={40}
        enableBackground="new 0 0 192 192"
        xmlSpace="preserve"
        className={classNames('mr-2 shrink-0', className)}
      >
        <title id="google-tag-manager-logo">Google Tag Manager logo</title>
        <rect fill="none" width="192" height="192" />
        <g>
          <polygon points="111.31,176.79 80.76,147 146.37,80 178,111 	" />
          <path d="M111.44,45.08L81,14L14.44,79.93c-8.58,8.58-8.58,22.49,0,31.08L80,177l31-29L61.05,95.47L111.44,45.08z" />
          <path
            d="M177.56,80.44l-66-66c-8.59-8.59-22.52-8.59-31.11,0c-8.59,8.59-8.59,22.52,0,31.11l66,66
		c8.59,8.59,22.52,8.59,31.11,0C186.15,102.96,186.15,89.03,177.56,80.44z"
          />
          <circle cx="95.5" cy="162.5" r="21.5" />
        </g>
      </svg>
      <span className="font-bold">Google Tag Manager</span>
    </div>
  )
}

GTMLogo.displayName = 'Google Tag Manager logo'
