'use client'

import { useEffect, useState } from 'react'
import { setCookie, hasCookie } from 'cookies-next'
import Link from 'next/link'
import {
  Button,
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from '@webappboost/ui'
import {
  GOOGLE_ANALYTICS_COOKIE_CONSENT_KEY,
  GOOGLE_ANALYTICS_COOKIE_CONSENT_MAX_AGE,
  updateGoogleAnalyticsCookieConsent
} from '@webappboost/analytics'

function CookieConsentBanner() {
  const [isBannerShown, setBannerShown] = useState(false)

  useEffect(() => {
    setBannerShown(!hasCookie(GOOGLE_ANALYTICS_COOKIE_CONSENT_KEY))
  }, [])

  const acceptCookie = () => {
    setBannerShown(false)
    setCookie(GOOGLE_ANALYTICS_COOKIE_CONSENT_KEY, 'granted', {
      maxAge: GOOGLE_ANALYTICS_COOKIE_CONSENT_MAX_AGE
    })
    updateGoogleAnalyticsCookieConsent('granted')
  }

  const denyCookie = () => {
    setBannerShown(false)
    setCookie(GOOGLE_ANALYTICS_COOKIE_CONSENT_KEY, 'denied', {
      maxAge: GOOGLE_ANALYTICS_COOKIE_CONSENT_MAX_AGE
    })
    updateGoogleAnalyticsCookieConsent('denied')
  }

  if (!isBannerShown) {
    return null
  }

  return (
    <Card className="fixed bottom-0 right-0 z-50 m-2 max-w-sm" tabIndex={-1}>
      <CardHeader>
        <CardTitle>Cookie Settings</CardTitle>
        <CardDescription>
          This website uses anonymous cookies to analyse traffic. See{' '}
          <Link
            href="/privacy-policy"
            className="text-primary font-medium underline underline-offset-4"
          >
            Privacy Policy
          </Link>
          .
        </CardDescription>
      </CardHeader>
      <CardFooter className="space-x-3">
        <Button
          variant="secondary"
          className="w-full"
          size="sm"
          onClick={denyCookie}
        >
          Deny All
        </Button>
        <Button className="w-full" size="sm" onClick={acceptCookie}>
          Accept All
        </Button>
      </CardFooter>
    </Card>
  )
}

export default CookieConsentBanner
