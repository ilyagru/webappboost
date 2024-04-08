import { H2 } from '@webappboost/ui'
import Image from 'next/image'
import Link from 'next/link'
import SubscribeForm from '@web-basic/components/forms/subscribe-form'

export default function LandingContact() {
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
              Stay in the loop
              <br />
            </H2>

            <p className="text-muted mb-8 max-w-md">
              Sign up for our newsletter to receive alerts about the app
              release, spam-free guaranteed.
            </p>

            <SubscribeForm className="mb-4" />

            <p className="text-muted max-w-md text-xs">
              By signing up to our newsletter you agree to our{' '}
              <Link
                href="/terms-of-service"
                className="font-medium underline underline-offset-4"
              >
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link
                href="/privacy-policy"
                className="font-medium underline underline-offset-4"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>

          <div className="bg-muted order-first h-48 w-full sm:order-none sm:h-auto sm:w-1/2 lg:w-3/5">
            <Image
              src="https://images.unsplash.com/photo-1557683311-eac922347aa1?auto=format&q=75&fit=crop&crop=top&w=1000&h=500"
              width={1000}
              height={500}
              loading="lazy"
              alt="Photo by Dom Hill"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
