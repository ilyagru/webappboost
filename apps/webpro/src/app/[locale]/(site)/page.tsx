import LandingNewsletter from '@webpro/components/landing-page/landing-newsletter'
import LandingFAQ from '@webpro/components/landing-page/landing-faq'
import LandingFeatures from '@webpro/components/landing-page/landing-features'
import LandingHero from '@webpro/components/landing-page/landing-hero'
import LandingPricing from '@webpro/components/landing-page/landing-pricing'
import LandingTechnologyCloud from '@webpro/components/landing-page/landing-technology-cloud'
import { setRequestLocale } from '@webpro/lib/intl'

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
