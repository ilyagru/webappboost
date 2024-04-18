import { H2 } from '@webappboost/ui'
import Image from 'next/image'
import { Link } from '@product/lib/intl'
import SubscribeForm from '@product/components/forms/subscribe-form'
import { useTranslations } from 'next-intl'
import IntlClientProvider from '../intl-provider'

export default function LandingNewsletter() {
  const t = useTranslations('Site.IndexPage.Newsletter')

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="px-safe py-6 sm:py-8 lg:py-12"
    >
      <div className="mx-auto max-w-screen-xl px-4 md:px-8">
        <div className="flex flex-col overflow-hidden rounded-lg sm:flex-row md:h-80">
          <div className="bg-foreground  flex w-full flex-col p-4 sm:w-1/2 sm:p-8 lg:w-2/5">
            <H2
              id="contact-title"
              className="text-background mb-4 text-xl font-bold md:text-2xl lg:text-4xl"
            >
              {t('title')}
              <br />
            </H2>

            <p className="text-muted mb-8 max-w-md">{t('description')}</p>

            <IntlClientProvider>
              <SubscribeForm className="mb-4" />
            </IntlClientProvider>

            <p className="text-muted max-w-md text-xs">
              {t.rich('caption', {
                terms: () => (
                  <Link
                    href="/terms-of-service"
                    className="font-medium underline underline-offset-4"
                  >
                    Terms of Service
                  </Link>
                ),
                privacy: () => (
                  <Link
                    href="/privacy-policy"
                    className="font-medium underline underline-offset-4"
                  >
                    Privacy Policy
                  </Link>
                )
              })}
            </p>
          </div>

          <div className="bg-muted order-first h-48 w-full sm:order-none sm:h-auto sm:w-1/2 lg:w-3/5">
            {/* <img
              src="https://images.unsplash.com/photo-1505846951821-e25bacf2eccd?auto=format&q=75&fit=crop&crop=top&w=1000&h=500"
              loading="lazy"
              alt="Photo by Dom Hill"
              className="h-full w-full object-cover object-center"
            /> */}
            <Image
              src="/larry-hi.svg"
              loading="lazy"
              alt="Contact illustration"
              className="h-full w-full object-fill object-center dark:hidden"
              height={500}
              width={1000}
            />
            <Image
              src="/larry-hi-light.svg"
              loading="lazy"
              alt="Contact illustration"
              className="hidden h-full w-full object-fill object-center dark:block"
              height={500}
              width={1000}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
