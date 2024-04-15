import { Icons } from '@webappboost/ui'
import config from '@product/config'
import Link from 'next/link'
import LogoName from '@product/components/logo-name'

const SOCIAL_MEDIA_LINKS = [
  { label: 'Blog RSS', href: 'feed:/rss', Icon: Icons.RssIcon, internal: true },
  {
    label: 'ilyagru on Twitter',
    href: `https://twitter.com/${config.social.twitter}`,
    Icon: Icons.TwitterLogoIcon,
    fill: true
  },
  {
    label: 'ilyagru on LinkedIn',
    href: `https://www.linkedin.com/in/${config.social.linkedIn}`,
    Icon: Icons.LinkedInLogoIcon
  },
  {
    label: 'ilyagru on GitHub',
    href: `https://github.com/${config.social.github}`,
    Icon: Icons.GitHubLogoIcon
  }
]

const FOOTER_LINK_GROUPS = [
  {
    title: 'Products',
    links: [
      { title: 'Overview', href: '/' },
      { title: 'Features', href: '/#features' },
      { title: 'Pricing', href: '/#pricing' }
    ]
  },
  {
    title: 'Company',
    links: [
      { title: 'About', href: '/' },
      { title: 'Jobs', href: '/' },
      { title: 'Press', href: '/' },
      { title: 'Blog', href: '/blog' }
    ]
  },
  {
    title: 'Support',
    links: [
      { title: 'Contact', href: '/#faq' },
      { title: 'Documentation', href: '/docs' },
      { title: 'FAQ', href: '/#faq' }
    ]
  },
  {
    title: 'Legal',
    links: [
      { title: 'Terms of Service', href: '/terms-of-service' },
      { title: 'Privacy Policy', href: '/privacy-policy' },
      { title: 'License', href: '/license' }
    ]
  }
]

export default function LandingFooter() {
  return (
    <div className="px-safe bg-black">
      <footer className="mx-auto max-w-screen-xl px-4 md:px-8">
        <div className="mb-16 grid grid-cols-2 gap-12 pt-10 md:grid-cols-4 lg:grid-cols-6 lg:gap-8 lg:pt-12">
          <div className="col-span-full lg:col-span-2">
            <div className="mb-4 lg:-mt-2">
              <LogoName className="text-2xl text-white md:text-2xl" />
            </div>

            <p className="mb-6 text-gray-400 sm:pr-8">{config.description}</p>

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
            <div key={group.title}>
              <div className="mb-4 font-bold uppercase tracking-widest text-gray-100">
                {group.title}
              </div>
              <nav className="flex flex-col gap-4">
                {group.links.map((link) => (
                  <div key={link.title}>
                    <Link
                      href={link.href}
                      className="text-gray-400 transition duration-100 hover:text-gray-200 active:text-gray-100"
                    >
                      {link.title}
                    </Link>
                  </div>
                ))}
              </nav>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 py-8 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} - {config.appName}. All rights reserved.
          Created by{' '}
          <a
            href="https://ilyagru.com"
            className="underline underline-offset-4"
          >
            ilyagru
          </a>
          .
        </div>
      </footer>
    </div>
  )
}
