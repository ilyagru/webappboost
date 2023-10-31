import LandingContact from '@product/components/landing-sections/landing-contact'
import LandingFAQ from '@product/components/landing-sections/landing-faq'
import LandingFeatures from '@product/components/landing-sections/landing-features'
import LandingHero from '@product/components/landing-sections/landing-hero'
import LandingPricing from '@product/components/landing-sections/landing-pricing'
import LandingTechnologyCloud from '@product/components/landing-sections/landing-technology-cloud'

export default function IndexPage() {
  return (
    <>
      <LandingHero />
      <LandingTechnologyCloud />
      <LandingFeatures />
      <LandingPricing />
      <LandingFAQ />
      <LandingContact />
    </>
  )
}
