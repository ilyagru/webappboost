import { Button, H1 } from '@webappboost/ui'
import config from '@product/config'
import Image from 'next/image'
import { Link } from '@product/lib/intl'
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
            <span className="mx-0 mb-4 max-w-md rounded-full bg-indigo-400 px-3 py-1 text-center text-xs font-medium uppercase tracking-wider text-white sm:mx-auto lg:mx-0">
              {t('offerTitle')}{' '}
              <Link
                href="#pricing"
                className="text-nowrap font-semibold text-white"
              >
                {t('offerButton')}
              </Link>
            </span>

            <a
              href="https://www.producthunt.com/posts/webappboost?utm_source=badge-featured&utm_medium=badge&utm_souce=badge-webappboost"
              target="_blank"
              className="mb-4 sm:mx-auto lg:mx-0"
            >
              <img
                src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=457922&theme=dark"
                alt="Webappboost - Minimalistic&#0032;yet&#0032;powerful&#0032;Next&#0046;js&#0032;boilerplate&#0032;to&#0032;launch&#0032;fast | Product Hunt"
                style={{ height: '36px' }}
                height="36"
              />
            </a>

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
                <a href="https://webappboost-pro.vercel.app" target="_blank">
                  {t('demoButton')}
                </a>
              </Button>
            </div>
          </div>
          <div className="h-48 w-full overflow-hidden lg:h-auto lg:w-6/12">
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
