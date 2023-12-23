import SectionHeading from '@product/components/section-heading'

import NextjsLogo from '@product/components/logos/nextjs-logo'
import NextAuthLogo from '@product/components/logos/next-auth-logo'
import TailwindCSSLogo from '@product/components/logos/tailwindcss-logo'
import ShadcnUILogo from '@product/components/logos/shadcn-ui-logo'
import StripeLogo from '@product/components/logos/stripe-logo'
import MongoDBLogo from '@product/components/logos/mongodb-logo'
import PrismaLogo from '@product/components/logos/prisma-logo'
import VercelLogo from '@product/components/logos/vercel-logo'
import SanityLogo from '@product/components/logos/sanity-logo'
import GTMLogo from '@product/components/logos/gtm-logo'
import SendgridLogo from '@product/components/logos/sendgrid-logo'
import TurborepoLogo from '@product/components/logos/turborepo-logo'

const LOGOS = [
  NextjsLogo,
  NextAuthLogo,
  TailwindCSSLogo,
  ShadcnUILogo,
  StripeLogo,
  MongoDBLogo,
  PrismaLogo,
  VercelLogo,
  SanityLogo,
  SendgridLogo,
  GTMLogo,
  TurborepoLogo
]

export default function LandingTechnologyCloud() {
  return (
    <section
      id="technology-cloud"
      aria-labelledby="technology-cloud-title"
      className="bg-muted px-safe py-6 sm:py-8 lg:py-12"
    >
      <div className="mx-auto max-w-screen-2xl px-4 md:px-8">
        <SectionHeading
          headingId="technology-cloud-title"
          title="Industry-leading technologies"
          description="Your all-in-one SaaS Starter Kit, with all the necessary tools and tech stack for your next project. With just a few clicks, you're ready to ship your SaaS venture."
        />

        <div className="bg-muted grid grid-cols-2 gap-12 rounded-lg p-10 sm:content-evenly md:grid-cols-4">
          {LOGOS.map((Logo, index) => (
            <div
              className="text-muted-foreground flex items-center justify-center"
              // eslint-disable-next-line react/no-array-index-key
              key={`technology-cloud-item-${index}`}
            >
              <Logo className="fill-muted-foreground h-10" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
