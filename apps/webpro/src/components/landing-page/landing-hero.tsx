import { Button, H1 } from '@webappboost/ui'
import config from '@webpro/config'
import Image from 'next/image'
import { Link } from '@webpro/lib/intl'
import { useTranslations } from 'next-intl'

export default function LandingHero() {
  const t = useTranslations('Site.IndexPage.Hero')

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="px-safe pb-6 sm:pb-8 lg:pb-12"
    >
      <div className="mx-auto max-w-screen-xl px-4 md:px-8">
        <div className="flex flex-col justify-between gap-6 sm:gap-10 md:gap-16 lg:flex-row">
          <div className="flex w-full flex-col justify-center sm:text-center lg:w-6/12 lg:py-12 lg:text-left xl:py-24">
            <p className="text-primary mb-4 font-semibold md:mb-4 md:text-lg">
              {t('titleCaption')}
            </p>
            <H1
              id="hero-title"
              className="text-foreground mb-8 text-4xl font-bold sm:text-5xl md:mb-10 md:text-6xl"
            >
              {t('title')}
            </H1>
            <p className="text-muted-foreground mb-8 leading-relaxed md:mb-10 lg:w-4/5 xl:text-lg">
              {t.rich('description', {
                i: (chunks) => <i>{chunks}</i>,
                appName: config.appName
              })}
            </p>
            <div className="flex flex-col gap-2.5 sm:flex-row sm:justify-center lg:justify-start">
              <Button size="lg" asChild>
                <Link href="/#pricing">
                  {t('getButton', { appName: config.appName })}
                </Link>
              </Button>
              <Button variant="secondary" size="lg" asChild>
                <Link href="/auth/sign-up">Sign Up</Link>
              </Button>
            </div>
          </div>
          <div className="h-48 w-full overflow-hidden lg:h-auto lg:w-6/12">
            <Image
              src="https://images.unsplash.com/photo-1557683311-eac922347aa1?auto=format&q=80&fit=crop&w=1000&h=1000"
              priority
              width={576}
              height={576}
              alt="Photo by Fakurian Design"
              className="h-full w-full rounded-lg object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
