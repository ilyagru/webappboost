import LandingNewsletter from '@product/components/landing-page/landing-newsletter'
import LandingFAQ from '@product/components/landing-page/landing-faq'
import LandingFeatures from '@product/components/landing-page/landing-features'
import LandingHero from '@product/components/landing-page/landing-hero'
import LandingPricing from '@product/components/landing-page/landing-pricing'
import LandingTechnologyCloud from '@product/components/landing-page/landing-technology-cloud'

export default function IndexPage() {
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
