import { H3, Icons } from '@webappboost/ui'
import SectionHeading from '@product/components/section-heading'
import config from '@product/config'
import { useTranslations } from 'next-intl'

const FEATURES = [
  {
    titleKey: 'superfastTitle',
    descriptionKey: 'superfastDescription',
    icon: <Icons.ZapIcon />
  },
  {
    titleKey: 'stylesTitle',
    descriptionKey: 'stylesDescription',
    icon: <Icons.PaletteIcon />
  },
  {
    titleKey: 'seoTitle',
    descriptionKey: 'seoDescription',
    icon: <Icons.SearchCheckIcon />
  },
  {
    titleKey: 'authTitle',
    descriptionKey: 'authDescription',
    icon: <Icons.FingerprintIcon />
  },
  {
    titleKey: 'databaseTitle',
    descriptionKey: 'databaseDescription',
    icon: <Icons.DatabaseZapIcon />
  },
  {
    titleKey: 'blogTitle',
    descriptionKey: 'blogDescription',
    icon: <Icons.NewspaperIcon />
  },
  {
    titleKey: 'aiTitle',
    descriptionKey: 'aiDescription',
    icon: <Icons.BotIcon />
  },
  {
    titleKey: 'emailsTitle',
    descriptionKey: 'emailsDescription',
    icon: <Icons.AtSignIcon />
  },
  {
    titleKey: 'paymentsTitle',
    descriptionKey: 'paymentsDescription',
    icon: <Icons.CreditCardIcon />
  },
  {
    titleKey: 'analyticsTitle',
    descriptionKey: 'analyticsDescription',
    icon: <Icons.LineChartIcon />
  },
  {
    titleKey: 'devToolsTitle',
    descriptionKey: 'devToolsDescription',
    icon: <Icons.WrenchIcon />
  },
  {
    titleKey: 'supportTitle',
    descriptionKey: 'supportDescription',
    icon: <Icons.LifeBuoyIcon />
  }
] as const

export default function LandingFeatures() {
  const t = useTranslations('Site.IndexPage.Features')

  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="px-safe py-6 sm:py-8 lg:py-12"
    >
      <div className="mx-auto max-w-screen-xl px-4 md:px-8">
        <SectionHeading
          headingId="features-title"
          title={t('title')}
          description={t('description', { appName: config.appName })}
        />

        <div className="grid gap-8 sm:grid-cols-2 md:gap-12 xl:grid-cols-3 xl:gap-16">
          {FEATURES.map((feature) => (
            <div key={feature.titleKey} className="flex gap-4 md:gap-6">
              <div className="bg-primary text-primary-foreground flex h-12 w-12 shrink-0 items-center justify-center rounded-md shadow-lg md:h-14 md:w-14 md:rounded-lg">
                {feature.icon}
              </div>

              <div>
                <H3 className="mb-2 text-lg font-semibold md:text-xl">
                  {t(feature.titleKey)}
                </H3>
                <p className="text-muted-foreground mb-2">
                  {t(feature.descriptionKey)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
