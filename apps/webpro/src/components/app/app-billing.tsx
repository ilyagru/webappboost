import {
  Button,
  H3,
  Icons,
  P,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Card
} from '@webappboost/ui'
import TierForm from '@webpro/components/forms/tier-form'
import { UserTier, getUserTierById } from '@webappboost/database'
import { useFormatter, useTranslations } from 'next-intl'
import Link from 'next/link'
import { getCurrentUser } from '@webpro/lib/auth'
import { use } from 'react'
import BillingPortalForm from '@webpro/components/forms/billing-portal-form'

const TIERS = [
  {
    tier: UserTier.TEAM,
    title: 'Team',
    descriptionKey: 'teamBundle.description',
    price: 29,
    isHighlighted: true,
    buttonKey: 'teamBundle.buyButton',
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
    features: [
      { titleKey: 'enterpriseBundle.firstItem' },
      { titleKey: 'enterpriseBundle.secondItem' },
      { titleKey: 'enterpriseBundle.thirdItem' },
      { titleKey: 'enterpriseBundle.fourthItem' },
      { titleKey: 'enterpriseBundle.fifthItem' }
    ]
  }
] as const

export default function AppBilling() {
  const t = useTranslations('Site.IndexPage.Pricing')
  const format = useFormatter()
  const user = use(getCurrentUser())
  const userTier = use(getUserTierById(user?.id ?? ''))

  return (
    <div>
      {userTier === UserTier.FREE ? (
        <div className="mx-auto max-w-screen-xl">
          <div className="mb-6 grid gap-6 sm:grid-cols-2 md:mb-8 lg:grid-cols-2 lg:gap-8">
            {TIERS.map((tier) => (
              <div
                key={tier.title}
                className="border-border relative flex flex-col rounded-lg border p-4 pt-6"
              >
                <div className="mb-12">
                  <H3 className="text-primary mb-2 text-center text-2xl font-bold">
                    {tier.title}
                  </H3>
                  <P className="text-secondary-foreground mx-auto mb-8 px-8 text-center">
                    {t(tier.descriptionKey)}
                  </P>

                  <div className="space-y-2">
                    {tier.features.map((feature) => (
                      <div key={feature.titleKey} className="flex gap-2">
                        <Icons.CheckIcon className="text-primary h-6 w-6 shrink-0" />
                        <span className="text-muted-foreground">
                          {t(feature.titleKey)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-auto flex flex-col gap-8">
                  <div className="flex items-end justify-center gap-1">
                    <span className="text-muted-foreground self-start">$</span>
                    <span className="text-foreground text-4xl font-bold">
                      {format.number(tier.price)}
                    </span>
                    <span className="text-muted-foreground">
                      {t('pricingUnit')}
                    </span>
                  </div>

                  <TierForm tier={tier.tier}>
                    <Button
                      size="lg"
                      className="w-full rounded-lg text-center font-semibold outline-none transition duration-100"
                      type="submit"
                    >
                      {t(tier.buttonKey)}
                    </Button>
                  </TierForm>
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
      ) : (
        <div className="mx-auto max-w-screen-xl">
          <Card className="sm:col-span-2">
            <CardHeader className="pb-3">
              <CardTitle>Your Subscription</CardTitle>
              <CardDescription className="max-w-lg text-balance leading-relaxed">
                You&lsquo;re currently on <b>{userTier?.toString()}</b> plan.
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <BillingPortalForm />
            </CardFooter>
          </Card>
        </div>
      )}
    </div>
  )
}
