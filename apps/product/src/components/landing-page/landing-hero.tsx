import { Button, H1 } from '@webappboost/ui'
import config from '@product/config'
import Image from 'next/image'
import Link from 'next/link'

export default function LandingHero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="px-safe pb-6 sm:pb-8 lg:pb-12"
    >
      <div className="mx-auto max-w-screen-xl px-4 md:px-8">
        <div className="flex flex-col justify-between gap-6 sm:gap-10 md:gap-16 lg:flex-row">
          <div className="flex w-full flex-col justify-center sm:text-center lg:w-6/12 lg:py-12 lg:text-left xl:py-24">
            <span className="mx-0 mb-4 max-w-xs rounded-full bg-indigo-400 px-3 py-1 text-center text-xs font-medium uppercase tracking-wider text-white sm:mx-auto lg:mx-0">
              Limited-time presale offer.{' '}
              <Link href="#pricing" className="font-semibold text-white ">
                Order now
              </Link>
            </span>

            <p className="text-primary mb-4 font-semibold md:mb-4 md:text-lg">
              Ecstatic to reveal
            </p>
            <H1
              id="hero-title"
              className="text-foreground mb-8 text-4xl font-bold sm:text-5xl md:mb-10 md:text-6xl"
            >
              {config.title}
            </H1>
            <p className="text-muted-foreground mb-8 leading-relaxed md:mb-10 lg:w-4/5 xl:text-lg">
              <i>{config.appName}</i> is a minimalistic yet powerful Next.js
              template with all the latest tech preconfigured. Build your next
              SaaS project, save weeks of work and launch what your customers
              will love.
            </p>
            <div className="flex flex-col gap-2.5 sm:flex-row sm:justify-center lg:justify-start">
              <Button size="lg" asChild>
                <Link href="/#pricing"> Get {config.appName}</Link>
              </Button>
              {/* <Button variant="secondary" size="lg" asChild>
                <Link
                  href={process.env.NEXT_PUBLIC_BASIC_BUNDLE_DEMO_URL}
                  target="_blank"
                >
                  Try demo
                </Link>
              </Button> */}
            </div>
          </div>
          <div className="h-48 w-full overflow-hidden lg:h-auto lg:w-6/12">
            {/* <Image
              src="https://images.unsplash.com/photo-1618004912476-29818d81ae2e?auto=format&q=75&fit=crop&w=1000"
              loading="lazy"
              width={576}
              height={536}
              alt="Photo by Fakurian Design"
              className="h-full w-full rounded-lg object-cover object-center"
            /> */}
            <Image
              priority
              src="/larry-high-five.svg"
              alt="larry"
              width={200}
              height={200}
              className="block h-full w-full dark:hidden"
            />
            <Image
              priority
              src="/larry-high-five-light.svg"
              alt="larry"
              width={200}
              height={200}
              className="hidden h-full w-full dark:block"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
