import { H1, P } from '@webappboost/ui'
import config from '@web-basic/config'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'By accessing our website, you are agreeing to be bound by these terms of service, and agree that you are responsible for compliance with any applicable local laws.',
  alternates: {
    canonical: new URL('/terms-of-service', config.siteUrl)
  }
}

export default function TermsOfServicePage() {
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

          <div className="grid gap-2 sm:grid-cols-1 md:grid-cols-2 md:gap-6 xl:gap-8" />
        </section>
      </div>
    </div>
  )
}
