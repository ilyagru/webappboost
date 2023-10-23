import SectionHeading from '@web/components/section-heading'

import NextjsLogo from '@web/components/logos/nextjs-logo'
import NextAuthLogo from '@web/components/logos/next-auth-logo'
import TailwindCSSLogo from '@web/components/logos/tailwindcss-logo'
import ShadcnUILogo from '@web/components/logos/shadcn-ui-logo'
import StripeLogo from '@web/components/logos/stripe-logo'
import MongoDBLogo from '@web/components/logos/mongodb-logo'
import PrismaLogo from '@web/components/logos/prisma-logo'
import VercelLogo from '@web/components/logos/vercel-logo'
import SanityLogo from '@web/components/logos/sanity-logo'
import GTMLogo from '@web/components/logos/gtm-logo'
import EmailsLogo from '@web/components/logos/emails-logo'
import TurborepoLogo from '@web/components/logos/turborepo-logo'

const logos = [
  NextjsLogo,
  NextAuthLogo,
  TailwindCSSLogo,
  ShadcnUILogo,
  StripeLogo,
  MongoDBLogo,
  PrismaLogo,
  VercelLogo,
  SanityLogo,
  EmailsLogo,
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
          {logos.map((Logo, index) => (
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
