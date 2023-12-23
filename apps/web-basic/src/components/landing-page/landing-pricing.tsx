import { Button, H3, Icons, P, classNames } from '@webappboost/ui'
import SectionHeading from '@web-basic/components/section-heading'
import config from '@web-basic/config'
import Link from 'next/link'

const TIERS = [
  {
    title: 'Free',
    description: 'For individuals and organizations who want to try our system',
    price: 0,
    button: {
      title: 'Join for free',
      href: '/'
    },
    features: [
      { title: '1.000 MB file storage' },
      { title: '2.000 MB bandwidth per month' },
      { title: '200 tasks per month' },
      { title: 'Community support' }
    ]
  },
  {
    title: 'Team',
    description: 'Advanced features for individuals and organizations',
    price: 29,
    isHighlighted: true,
    button: {
      title: 'Continue with team',
      href: '/'
    },
    features: [
      { title: 'Unlimited file storage' },
      { title: '10 GB bandwidth per month' },
      { title: '10.000 tasks per month' },
      { title: 'Email support' },
      { title: '100 Webhooks' }
    ]
  },
  {
    title: 'Enterprise',
    description: 'Maximum performance for organizations',
    price: 59,
    button: {
      title: 'Contact sales',
      href: '/'
    },
    features: [
      { title: 'Unlimited file storage' },
      { title: 'Unlimited bandwidth per month' },
      { title: '1.000.000 tasks per month' },
      { title: 'Email and phone support' },
      { title: 'Unlimited Webhooks' }
    ]
  }
]

export default function LandingPricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="px-safe py-6 sm:py-8 lg:py-12"
    >
      <div className="mx-auto max-w-screen-xl px-4 md:px-8">
        <SectionHeading
          headingId="pricing-title"
          title="Choose a Bundle"
          description={`Maximize your SaaS development potential with our preconfigured Next.js boilerplate in ${config.appName}. Customize your experience by selecting the bundle that suits your requirements.`}
        />
        <div className="mb-6 grid gap-6 sm:grid-cols-2 md:mb-8 lg:grid-cols-3 lg:gap-8">
          {TIERS.map((tier) => (
            <div
              key={tier.title}
              className={classNames(
                'border-border relative flex flex-col rounded-lg border p-4 pt-6',
                {
                  'border-0 bg-gradient-to-br from-[#25d0fe] to-[#863ee6] shadow-xl':
                    tier.isHighlighted
                }
              )}
            >
              {tier.isHighlighted && (
                <div className="absolute inset-x-0 -top-3 flex justify-center">
                  <span className="border-background flex h-6 items-center justify-center rounded-full border bg-gradient-to-r from-[#48b8fa] to-[#5c9ff7] px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white">
                    most popular
                  </span>
                </div>
              )}

              <div className="mb-12">
                <H3
                  className={classNames(
                    'text-primary mb-2 text-center text-2xl font-bold',
                    { 'text-white': tier.isHighlighted }
                  )}
                >
                  {tier.title}
                </H3>
                <P
                  className={classNames(
                    'text-secondary-foreground mx-auto mb-8 px-8 text-center',
                    { 'text-white': tier.isHighlighted }
                  )}
                >
                  {tier.description}
                </P>

                <div className="space-y-2">
                  {tier.features.map((feature) => (
                    <div key={feature.title} className="flex gap-2">
                      <Icons.CheckIcon
                        className={classNames('text-primary h-6 w-6 shrink-0', {
                          'text-blue-100': tier.isHighlighted
                        })}
                      />
                      <span
                        className={classNames('text-muted-foreground', {
                          'text-blue-100': tier.isHighlighted
                        })}
                      >
                        {feature.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-auto flex flex-col gap-8">
                <div className="flex items-end justify-center gap-1">
                  <span
                    className={classNames('text-muted-foreground self-start', {
                      'text-blue-100': tier.isHighlighted
                    })}
                  >
                    $
                  </span>
                  <span
                    className={classNames(
                      'text-foreground text-4xl font-bold',
                      { 'text-white': tier.isHighlighted }
                    )}
                  >
                    {tier.price}
                  </span>
                  <span
                    className={classNames('text-muted-foreground', {
                      'text-blue-100': tier.isHighlighted
                    })}
                  >
                    per user/month
                  </span>
                </div>

                <Button
                  size="lg"
                  variant={tier.isHighlighted ? undefined : 'secondary'}
                  className={classNames(
                    'w-full rounded-lg text-center font-semibold outline-none transition duration-100',
                    {
                      'bg-blue-200 bg-opacity-50 text-white hover:bg-blue-200 hover:bg-opacity-60':
                        tier.isHighlighted
                    }
                  )}
                  asChild
                >
                  <Link href={tier.button.href}>{tier.button.title}</Link>
                </Button>
              </div>
            </div>
          ))}
        </div>

        <P className="text-muted-foreground text-center text-sm sm:text-base">
          Need help deciding?{' '}
          <Link
            href="/#faq"
            className="text-primary font-medium underline underline-offset-4"
          >
            Get in touch
          </Link>
          .
        </P>
      </div>
    </section>
  )
}
