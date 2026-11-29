// @analytics/google-tag-manager doesn't have its own types,
// so we need to reference the local version
// to be able to use in another workspace and pass the `tsc` check.
// Learn more: https://janejeon.dev/using-type-definition-files-in-a-typescript-package/
// Learn more: https://turbo.build/repo/docs/handbook/sharing-code/internal-packages

// eslint-disable-next-line @typescript-eslint/triple-slash-reference
/// <reference path="../types/@analytics/google-tag-manager.d.ts" />

import Analytics from 'analytics'
import googleTagManager from '@analytics/google-tag-manager'

// Learn more: https://getanalytics.io

// Initialize analytics separately in every app where you need to track activity.
function initAnalytics({
  appName,
  googleTagManagerContainerId
}: {
  appName: string
  googleTagManagerContainerId: string
}) {
  return Analytics({
    app: appName,

    // Add other analytics tools if needed.
    // https://github.com/DavidWells/analytics/tree/master#analytic-plugins
    plugins: [
      googleTagManager({
        containerId: googleTagManagerContainerId,
        enabled: process.env.NODE_ENV === 'production'
      })
    ]
  })
}

export { initAnalytics }
