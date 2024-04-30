import LogoName from '@webpro/components/logo-name'
import AppNavMenu from '@webpro/components/app/app-nav-menu'

export default function AppSidebar() {
  return (
    <div className="bg-muted/40 hidden border-r md:block">
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
          <LogoName />
        </div>

        <AppNavMenu className="grid items-start px-2 text-sm font-medium lg:px-4" />
      </div>
    </div>
  )
}
