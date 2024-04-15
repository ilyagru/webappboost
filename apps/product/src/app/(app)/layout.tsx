import AppHeader from '@product/components/app/app-header'
import AppSidebar from '@product/components/app/app-sidebar'
import { auth } from '@product/lib/auth'
import { SessionProvider } from 'next-auth/react'
import { ReactNode } from 'react'

type AppRootLayoutProps = {
  children: ReactNode
}

export default async function AppRootLayout({ children }: AppRootLayoutProps) {
  const session = await auth()

  return (
    <SessionProvider session={session}>
      <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
        <AppSidebar />

        <div className="flex flex-col">
          <AppHeader />
          <main className="flex flex-1">{children}</main>
        </div>
      </div>
    </SessionProvider>
  )
}
