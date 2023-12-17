import LandingContact from '@web-basic/components/landing-sections/landing-contact'
import LandingFAQ from '@web-basic/components/landing-sections/landing-faq'
import LandingFeatures from '@web-basic/components/landing-sections/landing-features'
import LandingHero from '@web-basic/components/landing-sections/landing-hero'
import LandingPricing from '@web-basic/components/landing-sections/landing-pricing'
import LandingTechnologyCloud from '@web-basic/components/landing-sections/landing-technology-cloud'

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
