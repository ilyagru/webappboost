import { H1, H2, P } from '@webappboost/ui'
import config from '@webpro/config'
import { Metadata } from 'next'
import { setRequestLocale } from '@webpro/lib/intl'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'By accessing our website, you are agreeing to be bound by these terms of service, and agree that you are responsible for compliance with any applicable local laws.',
  alternates: {
    canonical: new URL('/terms-of-service', config.siteUrl)
  }
}

type TermsOfServicePageProps = {
  params: { locale: string }
}

export default function TermsOfServicePage({
  params: { locale }
}: TermsOfServicePageProps) {
  setRequestLocale(locale)

  return (
    <div className="bg-background px-safe pb-6 sm:pb-8 lg:pb-12">
      <div className="mx-auto max-w-screen-lg px-4 md:px-8">
        <section className="">
          <H1 className="text-foreground mb-4 text-3xl md:mb-6 lg:text-5xl">
            Terms of Service
          </H1>

          <P className="text-muted-foreground mb-8 md:text-lg">
            By accessing our website, you are agreeing to be bound by these
            terms of service, and agree that you are responsible for compliance
            with any applicable local laws.
          </P>

          <div>
            <H2 className="mt-10">General Terms</H2>
            <P>
              By accessing and placing an order with {config.appName} you
              confirm that you are in agreement with and bound by the terms and
              conditions contained in the Terms Of Use outlined below. These
              terms apply to the entire website and any email or other type of
              communication between you and {config.appName}.
            </P>
            <P>
              Under no circumstances shall {config.appName} team be liable for
              any direct, indirect, special, incidental or consequential
              damages, including, but not limited to, loss of data or profit,
              arising out of the use, or the inability to use, the materials on
              this site.
            </P>
            <H2 className="mt-10">Products</H2>
            <P>
              All products and services are delivered by {config.appName}.
              Purchases are delivered electronically.
            </P>
            <H2 className="mt-10">Security</H2>
            <P>
              {config.appName} does not process any order payments through the
              website. All payments are processed securely through Stripe, a
              third party online payment provider.
            </P>

            <H2 className="mt-10">Changes in Terms of Service</H2>
            <P>
              If we change our terms of use, we will post those changes on this
              page.
            </P>
            <P>This Privacy Policy was last updated on 22 December 2023.</P>
          </div>
        </section>
      </div>
    </div>
  )
}
