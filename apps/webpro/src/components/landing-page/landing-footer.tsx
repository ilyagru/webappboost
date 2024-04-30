import { Icons } from '@webappboost/ui'
import config from '@webpro/config'
import { Link } from '@webpro/lib/intl'
import LogoName from '@webpro/components/logo-name'
import { NestedKeyOf, useTranslations } from 'next-intl'
import { Locale } from '@webappboost/intl'

const SOCIAL_MEDIA_LINKS = [
  { label: 'Blog RSS', href: 'feed:/rss', Icon: Icons.RssIcon, internal: true },
  {
    label: `${config.appName} on Twitter`,
    href: `https://twitter.com/${config.social.twitter}`,
    Icon: Icons.TwitterLogoIcon,
    fill: true
  },
  {
    label: `${config.appName} on LinkedIn`,
    href: `https://www.linkedin.com/in/${config.social.linkedIn}`,
    Icon: Icons.LinkedInLogoIcon
  },
  {
    label: `${config.appName} on GitHub`,
    href: `https://github.com/${config.social.github}`,
    Icon: Icons.GitHubLogoIcon
  }
]

const FOOTER_LINK_GROUPS: {
  titleKey: NestedKeyOf<IntlMessages['Site']['Footer']>
  links: {
    titleKey: NestedKeyOf<IntlMessages['Site']['Footer']>
    href: string
    locale?: Locale
  }[]
}[] = [
  {
    titleKey: 'productSectonTitle',
    links: [
      { titleKey: 'overviewLink', href: '/' },
      { titleKey: 'featuresLink', href: '/#features' },
      { titleKey: 'pricingLink', href: '/#pricing' }
    ]
  },
  {
    titleKey: 'companySectiontitle',
    links: [
      { titleKey: 'aboutLink', href: '/' },
      { titleKey: 'jobsLink', href: '/' },
      { titleKey: 'pressLink', href: '/' },
      { titleKey: 'blogLink', href: '/blog' }
    ]
  },
  {
    titleKey: 'supportSectionTitle',
    links: [
      { titleKey: 'contactLink', href: '/#faq' },
      { titleKey: 'docsLink', href: '/', locale: 'en' },
      { titleKey: 'faqLink', href: '/#faq' }
    ]
  },
  {
    titleKey: 'legalSectionTitle',
    links: [
      { titleKey: 'termsOfServiceLink', href: '/terms-of-service' },
      { titleKey: 'privacyPolicyLink', href: '/privacy-policy' },
      { titleKey: 'licenseLink', href: '/license' }
    ]
  }
] as const

export default function LandingFooter() {
  const t = useTranslations('Site.Footer')

  return (
    <div className="px-safe bg-black">
      <footer className="mx-auto max-w-screen-xl px-4 md:px-8">
        <div className="mb-16 grid grid-cols-2 gap-12 pt-10 md:grid-cols-4 lg:grid-cols-6 lg:gap-8 lg:pt-12">
          <div className="col-span-full lg:col-span-2">
            <div className="mb-4 lg:-mt-2">
              <LogoName className="text-2xl text-white md:text-2xl" />
            </div>

            <p className="mb-6 text-gray-400 sm:pr-8">{t('description')}</p>

            <div className="flex gap-4">
              {SOCIAL_MEDIA_LINKS.map((item) =>
                item.internal ? (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-label={item.label}
                    className="text-gray-400 transition duration-100 hover:text-gray-300 active:text-gray-300"
                    target="_blank"
                  >
                    <item.Icon className="h-5 w-5" />
                  </Link>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-label={item.label}
                    target="_blank"
                    className="text-gray-400 transition duration-100 hover:text-gray-300 active:text-gray-300"
                  >
                    <item.Icon className="h-5 w-5" />
                  </Link>
                )
              )}
            </div>
          </div>

          {FOOTER_LINK_GROUPS.map((group) => (
            <div key={group.titleKey}>
              <div className="mb-4 font-bold uppercase tracking-widest text-gray-100">
                {t(group.titleKey)}
              </div>
              <nav className="flex flex-col gap-4">
                {group.links.map((link) => (
                  <div key={link.titleKey}>
                    <Link
                      href={link.href}
                      locale={link.locale}
                      className="text-gray-400 transition duration-100 hover:text-gray-200 active:text-gray-100"
                    >
                      {t(link.titleKey)}
                    </Link>
                  </div>
                ))}
              </nav>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 py-8 text-center text-sm text-gray-400">
          {t.rich('copyright', {
            date: new Date().getFullYear(),
            appName: config.appName,
            author: () => (
              <a
                href="https://ilyagru.com"
                className="underline underline-offset-4"
              >
                ilyagru
              </a>
            )
          })}
        </div>
      </footer>
    </div>
  )
}
