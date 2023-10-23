import { H1 } from '@nextcdkturborepo/ui'
import config from '@web/config'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'This policy (&rsquo;Privacy Policy&rsquo;) outlines the way we collect, use and disclose &rsquo;personal information&rsquo;. Please read our Privacy Policy below carefully.',
  alternates: {
    canonical: new URL('/privacy-plicy', config.siteUrl)
  }
}

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-background px-safe pb-6 sm:pb-8 lg:pb-12">
      <div className="mx-auto max-w-screen-lg px-4 md:px-8">
        <section className="">
          <H1 className="text-foreground mb-4 text-3xl md:mb-6 lg:text-5xl">
            Privacy Policy
          </H1>

          <p className="text-muted-foreground mb-8 md:text-lg">
            This policy (&rsquo;Privacy Policy&rsquo;) outlines the way we
            collect, use and disclose &rsquo;personal information&rsquo;. Please
            read our Privacy Policy below carefully.
          </p>

          <div className="grid gap-2 sm:grid-cols-1 md:grid-cols-2 md:gap-6 xl:gap-8" />
        </section>
      </div>
    </div>
  )
}
