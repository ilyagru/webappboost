'use client'

import { useEffect } from 'react'
import { GoogleTagManagerNoScript } from '@webappboost/analytics'
import { usePathname, useSearchParams } from 'next/navigation'
import analytics from '@product/lib/analytics'

export default function AnalyticsScripts() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  // Track page views
  useEffect(() => {
    if (pathname) {
      const url = window.origin + pathname
      analytics.page({ url, search: searchParams?.toString() })
    }
  }, [pathname, searchParams])

  return (
    // noscript is necessary for to set up Google Tag Manager completely.
    <GoogleTagManagerNoScript
      containerId={process.env.NEXT_PUBLIC_GOOGLE_TAG_MANAGER_CONTAINER_ID}
    />
  )
}
