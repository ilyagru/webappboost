import { ReactNode } from 'react'

type AuthLayoutProps = {
  children: ReactNode
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="bg-muted flex h-screen items-center justify-center py-6 sm:py-8 lg:py-12">
      {children}
    </div>
  )
}
