import { classNames } from '@webappboost/ui'

type NextAuthLogoProps = {
  className?: string
}

export default function NextAuthLogo({ className }: NextAuthLogoProps) {
  return (
    <div className="flex flex-row items-center">
      <svg
        aria-labelledby="next-auth-logo"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 48 48"
        width={48}
        fill="none"
        className={classNames('mr-1', className)}
      >
        <title id="next-auth-logo">NextAuth logo</title>
        <path
          d="M8.6343 9.51691C13.335 8.13331 20.6015 5.96604 23.3769 5.1375C24.1149 4.91717 24.8957 4.91313 25.6349 5.12944C28.2981 5.90876 35.1388 7.91899 40.276 9.50277C41.1119 9.76049 41.6815 10.5526 41.6643 11.4272C41.1766 36.2674 28.5102 41.9425 25.2609 42.9912C24.768 43.1503 24.2455 43.1506 23.7521 42.9928C20.4864 41.9486 7.71605 36.2842 7.21511 11.4553C7.19719 10.5673 7.78225 9.76771 8.6343 9.51691Z"
          fill="#D9D9D9"
        />
        <mask
          id="mask0_11995_65555"
          maskUnits="userSpaceOnUse"
          x="7"
          y="4"
          width="35"
          height="40"
        >
          <path
            d="M8.6343 9.51691C13.335 8.13331 20.6015 5.96604 23.3769 5.1375C24.1149 4.91717 24.8957 4.91313 25.6349 5.12944C28.2981 5.90876 35.1388 7.91899 40.276 9.50277C41.1119 9.76049 41.6815 10.5526 41.6643 11.4272C41.1766 36.2674 28.5102 41.9425 25.2609 42.9912C24.768 43.1503 24.2455 43.1506 23.7521 42.9928C20.4864 41.9486 7.71605 36.2842 7.21511 11.4553C7.19719 10.5673 7.78225 9.76771 8.6343 9.51691Z"
            fill="#D9D9D9"
          />
        </mask>
        <g mask="url(#mask0_11995_65555)">
          <path
            d="M24.507 23.4592L24.2366 4.12395L42.7605 9.12676L24.507 23.4592Z"
            fill="url(#paint0_linear_11995_65555)"
          />
          <path
            d="M24.5068 23.4592V4.8L6.79415 9.5324L4.36035 21.0254L12.0674 33.0592L24.5068 23.4592Z"
            fill="url(#paint1_linear_11995_65555)"
          />
          <path
            d="M42.2197 9.53239L11.7971 33.0592V43.7408H41.814L42.2197 9.53239Z"
            fill="url(#paint2_linear_11995_65555)"
          />
        </g>
        <defs>
          <linearGradient
            id="paint0_linear_11995_65555"
            x1="24.507"
            y1="4.8"
            x2="37.4873"
            y2="13.3183"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="currentColor" />
            <stop offset="1" stopColor="currentColor" />
          </linearGradient>
          <linearGradient
            id="paint1_linear_11995_65555"
            x1="7.335"
            y1="9.93803"
            x2="24.5068"
            y2="23.1887"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="currentColor" />
            <stop offset="1" stopColor="currentColor" />
          </linearGradient>
          <linearGradient
            id="paint2_linear_11995_65555"
            x1="41.5436"
            y1="9.66761"
            x2="19.0985"
            y2="40.7662"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="currentColor" />
            <stop offset="1" stopColor="currentColor" />
          </linearGradient>
        </defs>
      </svg>
      <span className="font-bold">NextAuth</span>
    </div>
  )
}

NextAuthLogo.displayName = 'NextAuth logo'
