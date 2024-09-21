import { H3, Separator } from '@webappboost/ui'
import AppBilling from '@webpro/components/app/app-billing'
import { setRequestLocale } from '@webpro/lib/intl'
import { Suspense } from 'react'

type BillingPageProps = {
  params: { locale: string }
}

export default function BillingPage({ params: { locale } }: BillingPageProps) {
  setRequestLocale(locale)

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-6 md:p-6">
      <div>
        <H3 className="text-lg font-medium">Billing</H3>
        <p className="text-muted-foreground text-sm">
          Unlock all features and get unlimited access to our support team.
        </p>
      </div>

      <Separator />

      <Suspense>
        <AppBilling />
      </Suspense>
    </div>
  )
}
