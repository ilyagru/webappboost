import { H1, P, Ul } from '@webappboost/ui'
import config from '@product/config'
import { Metadata } from 'next'
import { Link, setRequestLocale } from '@product/lib/intl'

export const metadata: Metadata = {
  title: 'Thank you',
  description:
    'Thank you for your purchase of the template! You will get an email with the download link shortly. I&rsquo;m curious to see what you&rsquo;re building. Happy coding!',
  alternates: {
    canonical: new URL('/thank-you', config.siteUrl)
  }
}

type ThankYouPageProps = {
  params: { locale: string }
}

export default function ThankYouPage({
  params: { locale }
}: ThankYouPageProps) {
  setRequestLocale(locale)

  return (
    <div className="bg-background px-safe pb-6 sm:pb-8 lg:pb-12">
      <div className="mx-auto max-w-screen-lg px-4 md:px-8">
        <section>
          <H1 className="text-foreground mb-4 text-3xl md:mb-6 lg:text-5xl">
            Thank you!
          </H1>

          <P className="text-muted-foreground mb-8 md:text-lg">
            Thank you for your purchase of the template! You will get an email
            with the download link shortly. I&rsquo;m curious to see what
            you&rsquo;re building. Happy coding!
          </P>
          <Ul>
            <li>
              <P>
                Now you might want to take a look at the{' '}
                <Link
                  href="/docs"
                  locale="en"
                  className="text-primary font-medium underline underline-offset-4"
                >
                  Documentation
                </Link>
                .
              </P>
            </li>
            <li>
              <P>
                If you have any questions or need support, refer to{' '}
                <Link
                  href="/#faq"
                  className="text-primary font-medium underline underline-offset-4"
                >
                  FAQ
                </Link>
                .
              </P>
            </li>
          </Ul>
        </section>
      </div>
    </div>
  )
}
