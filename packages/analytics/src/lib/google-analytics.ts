/// <reference types="@types/gtag.js" />

export const GOOGLE_ANALYTICS_COOKIE_CONSENT_KEY =
  'google_analytics_cookie_consent'
export const GOOGLE_ANALYTICS_COOKIE_CONSENT_MAX_AGE = 60 * 60 * 24 * 122 // 4 months

export type CONSENT_VALUE = 'granted' | 'denied'

export function updateGoogleAnalyticsCookieConsent(
  consentValue: CONSENT_VALUE
) {
  window?.gtag('consent', 'update', {
    ad_storage: consentValue,
    analytics_storage: consentValue
  })
}

export function setDefaultGoogleAnalyticsCookieConsent(
  consentValue: CONSENT_VALUE
) {
  return `window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('consent', 'default', {
      'ad_storage': '${consentValue}',
      'analytics_storage': '${consentValue}'
    });`
}
