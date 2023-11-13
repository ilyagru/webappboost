'use client'

import { useEffect } from 'react'
import {
  CONSENT_VALUE,
  GOOGLE_ANALYTICS_COOKIE_CONSENT_KEY,
  GoogleTagManagerNoScript,
  setDefaultGoogleAnalyticsCookieConsent
} from '@webappboost/analytics'
import { usePathname, useSearchParams } from 'next/navigation'
import analytics from '@product/lib/analytics'
import Script from 'next/script'
import { getCookie } from 'cookies-next'
import CookieConsentBanner from '@product/components/cookie-consent-banner'

export default function AnalyticsScripts() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const cookieConsent =
    getCookie(GOOGLE_ANALYTICS_COOKIE_CONSENT_KEY) ?? 'denied'

  // Track page views
  useEffect(() => {
    if (pathname) {
      const url = window.origin + pathname
      analytics.page({ url, search: searchParams?.toString() })
    }
  }, [pathname, searchParams])

  return (
    <>
      <Script id="google-analytics-cookie-consent" strategy="afterInteractive">
        {setDefaultGoogleAnalyticsCookieConsent(cookieConsent as CONSENT_VALUE)}
      </Script>

      {/* noscript is necessary to set up Google Tag Manager completely. */}
      <GoogleTagManagerNoScript
        containerId={process.env.NEXT_PUBLIC_GOOGLE_TAG_MANAGER_CONTAINER_ID}
      />

      <CookieConsentBanner />
    </>
  )
}
