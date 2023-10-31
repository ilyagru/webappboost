import AppName from '@product/components/app-name'
import NavMenu from '@product/components/nav-menu'

export default function LandingHeader() {
  return (
    <div className="px-safe red pb-6 sm:pb-8 lg:pb-12">
      <div className="mx-auto max-w-screen-xl px-4 md:px-8">
        <header className="mb-8 flex items-center justify-between py-4 md:mb-12 md:py-8 xl:mb-16">
          <AppName />
          <NavMenu />
        </header>
      </div>
    </div>
  )
}
