'use client'

import { initStripeClient } from '@product/lib/payments'
import { Tier } from '@webappboost/payments'
import { ReactNode } from 'react'

initStripeClient()

type TierFormProps = {
  tier: Tier
  children: ReactNode
}

export default function TierForm({ tier, children }: TierFormProps) {
  return (
    <form action="/api/payments/checkout-session" method="POST">
      <input type="hidden" value={tier} name="tier" />
      {children}
    </form>
  )
}
