import { classNames } from '@webappboost/ui'

type ShadcnUILogoProps = {
  className?: string
}

export default function ShadcnUILogo({ className }: ShadcnUILogoProps) {
  return (
    <div className="flex flex-row items-center">
      <svg
        aria-labelledby="shadcn-ui-logo"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 256 256"
        width={40}
        className={classNames('mr-2', className)}
      >
        <title id="shadcn-ui-logo">shadcn/ui logo</title>
        <rect width="256" height="256" fill="none" />
        <line
          x1="208"
          y1="128"
          x2="128"
          y2="208"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="16"
        />
        <line
          x1="192"
          y1="40"
          x2="40"
          y2="192"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="16"
        />
      </svg>
      <span className="font-bold">shadcn/ui</span>
    </div>
  )
}

ShadcnUILogo.displayName = 'shadcn/ui logo'
