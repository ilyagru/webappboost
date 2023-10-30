import { initAnalytics } from '@webappboost/analytics'

const analytics = initAnalytics({
  appName: process.env.APP_NAME,
  googleTagManagerContainerId:
    process.env.NEXT_PUBLIC_GOOGLE_TAG_MANAGER_CONTAINER_ID
})

export default analytics
