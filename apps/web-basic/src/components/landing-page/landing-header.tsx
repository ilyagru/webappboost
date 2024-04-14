import LogoName from '@web-basic/components/logo-name'
import SiteNavMenu from '@web-basic/components/site-nav-menu'

export default function LandingHeader() {
  return (
    <div className="px-safe pb-6 sm:pb-8 lg:pb-12">
      <div className="mx-auto max-w-screen-xl px-4 md:px-8">
        <header className="mb-8 flex items-center justify-between py-4 md:mb-12 md:py-8 xl:mb-16">
          <LogoName />
          <SiteNavMenu />
        </header>
      </div>
    </div>
  )
}
