import SectionHeading from '@web-basic/components/section-heading'
import NextjsLogo from '@web-basic/components/logos/nextjs-logo'
import TailwindCSSLogo from '@web-basic/components/logos/tailwindcss-logo'
import ShadcnUILogo from '@web-basic/components/logos/shadcn-ui-logo'
import VercelLogo from '@web-basic/components/logos/vercel-logo'
import SanityLogo from '@web-basic/components/logos/sanity-logo'
import TurborepoLogo from '@web-basic/components/logos/turborepo-logo'

const LOGOS = [
  NextjsLogo,
  TailwindCSSLogo,
  ShadcnUILogo,
  VercelLogo,
  SanityLogo,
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
          title="State-of-the-art technologies"
          description="Kickstart your SaaS endeavor instantly using our turnkey Starter Kit - a one-click solution packed with the tools and tech you need for a successful launch."
        />

        <div className="bg-muted grid grid-cols-1 gap-12 rounded-lg p-10 sm:grid-cols-2 sm:content-evenly md:grid-cols-3">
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
