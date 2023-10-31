import config from '@product/config'
import { initAnalytics } from '@webappboost/analytics'

const analytics = initAnalytics({
  appName: config.appName,
  googleTagManagerContainerId:
    process.env.NEXT_PUBLIC_GOOGLE_TAG_MANAGER_CONTAINER_ID
})

export default analytics
