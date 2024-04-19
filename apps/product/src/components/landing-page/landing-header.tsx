import LogoName from '@product/components/logo-name'
import SiteNavMenu from '@product/components/site-nav-menu'
import IntlClientProvider from '@product/components/intl-provider'

export default function LandingHeader() {
  return (
    <div className="px-safe pb-6 sm:pb-8 lg:pb-12">
      <div className="mx-auto max-w-screen-xl px-4 md:px-8">
        <header className="mb-8 flex items-center justify-between py-4 md:mb-12 md:py-8 xl:mb-16">
          <LogoName />
          <IntlClientProvider>
            <SiteNavMenu />
          </IntlClientProvider>
        </header>
      </div>
    </div>
  )
}
