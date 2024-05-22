import { Button, H3, Icons, P, Small } from '@webappboost/ui'
import SectionHeading from '@product/components/section-heading'
import config from '@product/config'
import TierForm from '@product/components/forms/tier-form'
import { Tier } from '@webappboost/payments'
import { useFormatter, useTranslations } from 'next-intl'

const BASIC_TIER_ITEMS = [
  { titleKey: 'typescriptItem' },
  { titleKey: 'nextjsItem' },
  { titleKey: 'uiItem' },
  { titleKey: 'landingPageItem' },
  { titleKey: 'blogItem' },
  { titleKey: 'seoItem' },
  { titleKey: 'devToolsItem' },
  { titleKey: 'deploymentItem' },
  { titleKey: 'supportItem' }
] as const

const PRO_TIER_ITEMS = [
  { titleKey: 'allBasicItem' },
  { titleKey: 'authItem' },
  { titleKey: 'databaseItem' },
  { titleKey: 'analyticsItem' },
  { titleKey: 'paymentsItem' },
  { titleKey: 'emailsItem' },
  { titleKey: 'aiItem' },
  { titleKey: 'errorsItem' },
  { titleKey: 'intlItem' },
  { titleKey: 'supportItem' }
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
      <div className="mx-auto max-w-screen-lg px-4 md:px-8">
        <SectionHeading
          headingId="pricing-title"
          title={t('title')}
          description={t('description', { appName: config.appName })}
        />

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-0">
          <div className="w-full rounded-lg bg-gray-800 p-6 sm:w-1/2 sm:rounded-r-none sm:p-8 lg:w-1/3">
            <div className="mb-4">
              <H3 className="text-2xl font-semibold text-gray-100 sm:text-3xl">
                {t('basicBundle.title')}
              </H3>
              <p className="text-gray-300">{t('basicBundle.description')}</p>
            </div>
            <div className="mb-4 space-x-2">
              <span className="text-4xl font-bold text-gray-100">
                {format.number(19.95, { currency: 'EUR', style: 'currency' })}
              </span>
              <span className="text-2xl text-blue-100 line-through">
                {format.number(39.9, { currency: 'EUR', style: 'currency' })}
              </span>
            </div>
            <ul className="mb-6 space-y-2 text-gray-300">
              {BASIC_TIER_ITEMS.map((item) => (
                <li key={item.titleKey} className="flex items-center gap-1.5">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 shrink-0"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    width={20}
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>{t(`basicBundle.${item.titleKey}`)}</span>
                </li>
              ))}
            </ul>
            <TierForm tier={Tier.Basic}>
              <Button
                size="lg"
                type="submit"
                role="link"
                className="w-full rounded-lg bg-gray-500 text-center font-semibold text-gray-100 outline-none ring-blue-300 transition duration-100 hover:bg-gray-600 focus-visible:ring active:text-gray-300"
              >
                {t('basicBundle.downloadButton')}
              </Button>
              <Small className="mt-2 block text-center text-xs text-gray-400">
                {t('basicBundle.caption')}
              </Small>
            </TierForm>
          </div>
          <div className="w-full rounded-lg bg-gradient-to-tr from-blue-500 to-violet-400 p-6 shadow-xl sm:w-1/2 sm:p-8">
            <div className="mb-4 flex flex-col items-start justify-between gap-4 lg:flex-row">
              <div>
                <H3 className="text-2xl font-semibold text-white sm:text-3xl">
                  {t('proBundle.title')}
                </H3>
                <p className="text-blue-100">{t('proBundle.description')}</p>
              </div>
              <span className="order-first inline-block rounded-full bg-indigo-200 bg-opacity-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white lg:order-none">
                {t('proBundle.offerTitle')}
              </span>
            </div>
            <div className="mb-4 space-x-2">
              <span className="text-4xl font-bold text-white">
                {format.number(89.5, { currency: 'EUR', style: 'currency' })}
              </span>
              <span className="text-2xl text-blue-100 line-through">
                {format.number(179.0, { currency: 'EUR', style: 'currency' })}
              </span>
            </div>
            <ul className="mb-6 space-y-2 text-blue-100">
              {PRO_TIER_ITEMS.map((item) => (
                <li key={item.titleKey} className="flex items-center gap-1.5">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 shrink-0"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    width={20}
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>{t(`proBundle.${item.titleKey}`)}</span>
                </li>
              ))}
            </ul>
            <TierForm tier={Tier.Pro}>
              <Button
                size="lg"
                type="submit"
                role="link"
                className="w-full rounded-lg bg-blue-200 bg-opacity-50 text-center font-semibold text-white outline-none ring-blue-300 transition duration-100 hover:bg-blue-400 focus-visible:ring active:text-gray-100"
              >
                {t('proBundle.downloadButton')}
              </Button>
              <Small className="mt-2 block text-center text-xs text-blue-200">
                {t.rich('proBundle.caption', {
                  br: () => <br />
                })}
              </Small>
            </TierForm>
          </div>
        </div>
        <P className="text-muted-foreground flex items-center justify-center text-center text-sm italic">
          {t('caption')}
          <Icons.CheckIcon className="ml-2 h-4 w-4" />
        </P>
      </div>
    </section>
  )
}
