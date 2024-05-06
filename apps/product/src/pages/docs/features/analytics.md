# Analytics [PRO]

The boilerplate has analytics as well and uses the [Analytics](https://getanalytics.io/) package from David Wells which is a lightweight wrapper for many analytics tools. It is like Prisma for Analytics, so it's easy to connect to different analytics services at once and use it with the universal API.

The configuration is located at `packages/analytics`.

## Google Tag Manager Setup

1. Go to [Google Tag Manager](https://tagmanager.google.com) and create an account for your project with the Web container type.

2. Note the container ID (starts with GTM-) and add it to the `.env` file.

```
NEXT_PUBLIC_GOOGLE_TAG_MANAGER_CONTAINER_ID=
```

3. Done! You might want to connect Tag Manager to Google Analytics. Refer to [Tag Manager Help](https://support.google.com/tagmanager/answer/9442095?hl=en) to be able to see events in Google Analytics.

Since Google analytics tools use cookies, there is a requirement to have a cookie banner disclose tracking. Webappboost has the banner (with consent mode) implemented out of the box.

Refer to the [Analytics docs](https://getanalytics.io/plugins) to see all available analytics provider plugins.
