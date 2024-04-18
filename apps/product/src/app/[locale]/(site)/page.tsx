import LandingNewsletter from '@product/components/landing-page/landing-newsletter'
import LandingFAQ from '@product/components/landing-page/landing-faq'
import LandingFeatures from '@product/components/landing-page/landing-features'
import LandingHero from '@product/components/landing-page/landing-hero'
import LandingPricing from '@product/components/landing-page/landing-pricing'
import LandingTechnologyCloud from '@product/components/landing-page/landing-technology-cloud'
// eslint-disable-next-line camelcase
import { unstable_setRequestLocale } from 'next-intl/server'

type IndexPageProps = {
  params: { locale: string }
}

export default function IndexPage({ params: { locale } }: IndexPageProps) {
  // To use static rendering with next-intl
  // https://next-intl-docs.vercel.app/docs/getting-started/app-router#static-rendering
  // eslint-disable-next-line camelcase
  unstable_setRequestLocale(locale)

  return (
    <>
      <LandingHero />
      <LandingTechnologyCloud />
      <LandingFeatures />
      <LandingPricing />
      <LandingFAQ />
      <LandingNewsletter />
    </>
  )
}
