import LandingContact from '@webbasic/components/landing-page/landing-contact'
import LandingFAQ from '@webbasic/components/landing-page/landing-faq'
import LandingFeatures from '@webbasic/components/landing-page/landing-features'
import LandingHero from '@webbasic/components/landing-page/landing-hero'
import LandingPricing from '@webbasic/components/landing-page/landing-pricing'
import LandingTechnologyCloud from '@webbasic/components/landing-page/landing-technology-cloud'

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
