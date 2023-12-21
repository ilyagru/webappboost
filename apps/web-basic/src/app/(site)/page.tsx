import LandingContact from '@web-basic/components/landing-page/landing-contact'
import LandingFAQ from '@web-basic/components/landing-page/landing-faq'
import LandingFeatures from '@web-basic/components/landing-page/landing-features'
import LandingHero from '@web-basic/components/landing-page/landing-hero'
import LandingPricing from '@web-basic/components/landing-page/landing-pricing'
import LandingTechnologyCloud from '@web-basic/components/landing-page/landing-technology-cloud'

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
