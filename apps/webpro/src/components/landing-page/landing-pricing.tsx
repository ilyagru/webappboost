import { Button, H3, Icons, P, classNames } from '@webappboost/ui'
import SectionHeading from '@webpro/components/section-heading'
import config from '@webpro/config'
import { UserTier } from '@webappboost/database'
import { useFormatter, useTranslations } from 'next-intl'
import Link from 'next/link'

const TIERS = [
  {
    tier: UserTier.FREE,
    title: 'Free',
    descriptionKey: 'freeBundle.description',
    price: 0,
    isHighlighted: false,
    buttonKey: 'freeBundle.buyButton',
    buttonHref: '/auth/sign-up',
    features: [
      { titleKey: 'freeBundle.firstItem' },
      { titleKey: 'freeBundle.secondItem' },
      { titleKey: 'freeBundle.thirdItem' },
      { titleKey: 'freeBundle.fourthItem' },
      { titleKey: 'freeBundle.fifthItem' }
    ]
  },
  {
    tier: UserTier.TEAM,
    title: 'Team',
    descriptionKey: 'teamBundle.description',
    price: 29,
    isHighlighted: true,
    buttonKey: 'teamBundle.buyButton',
    buttonHref: '/billing',
    features: [
      { titleKey: 'teamBundle.firstItem' },
      { titleKey: 'teamBundle.secondItem' },
      { titleKey: 'teamBundle.thirdItem' },
      { titleKey: 'teamBundle.fourthItem' },
      { titleKey: 'teamBundle.fifthItem' }
    ]
  },
  {
    title: 'Enterprise',
    tier: UserTier.ENTERPRISE,
    descriptionKey: 'enterpriseBundle.description',
    price: 59,
    isHighlighted: false,
    buttonKey: 'enterpriseBundle.buyButton',
    buttonHref: '/billing',
    features: [
      { titleKey: 'enterpriseBundle.firstItem' },
      { titleKey: 'enterpriseBundle.secondItem' },
      { titleKey: 'enterpriseBundle.thirdItem' },
      { titleKey: 'enterpriseBundle.fourthItem' },
      { titleKey: 'enterpriseBundle.fifthItem' }
    ]
  }
] as const

export default function LandingPricing() {
  const t = useTranslations('Site.IndexPage.Pricing')
  const format = useFormatter()

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="px-safe py-6 sm:py-8 lg:py-12"
    >
      <div className="mx-auto max-w-screen-xl px-4 md:px-8">
        <SectionHeading
          headingId="pricing-title"
          title={t('title')}
          description={t('description', {
            appName: config.appName
          })}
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
                    {t('highlightedTitle')}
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
                  {t(tier.descriptionKey)}
                </P>

                <div className="space-y-2">
                  {tier.features.map((feature) => (
                    <div key={feature.titleKey} className="flex gap-2">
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
                        {t(feature.titleKey)}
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
                    {format.number(tier.price)}
                  </span>
                  <span
                    className={classNames('text-muted-foreground', {
                      'text-blue-100': tier.isHighlighted
                    })}
                  >
                    {t('pricingUnit')}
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
                  <Link href={tier.buttonHref}>{t(tier.buttonKey)}</Link>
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
