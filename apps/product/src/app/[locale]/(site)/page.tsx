import LandingNewsletter from '@product/components/landing-page/landing-newsletter'
import LandingFAQ from '@product/components/landing-page/landing-faq'
import LandingFeatures from '@product/components/landing-page/landing-features'
import LandingHero from '@product/components/landing-page/landing-hero'
import LandingPricing from '@product/components/landing-page/landing-pricing'
import LandingTechnologyCloud from '@product/components/landing-page/landing-technology-cloud'
import { setRequestLocale } from '@product/lib/intl'

type IndexPageProps = {
  params: { locale: string }
}

export default function IndexPage({ params: { locale } }: IndexPageProps) {
  setRequestLocale(locale)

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
