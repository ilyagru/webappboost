import Analytics from 'analytics'

import googleTagManager from '@analytics/google-tag-manager'

/* Initialize analytics separately in every app where you need to track activity. */
function initAnalytics({
  appName,
  googleTagManagerContainerId
}: {
  appName: string
  googleTagManagerContainerId: string
}) {
  return Analytics({
    app: appName,
    debug: process.env.NODE_ENV === 'development',

    // Add other analytics tools if needed.
    // https://github.com/DavidWells/analytics/tree/master#analytic-plugins
    plugins: [
      googleTagManager({
        containerId: googleTagManagerContainerId
      })
    ]
  })
}

export { initAnalytics }
