import { StripeServerClient, StripeClient } from '@webappboost/payments'

const stripeServerClient = new StripeServerClient(process.env.STRIPE_SECRET_KEY)

async function initStripeClient() {
  await StripeClient.load(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
}

export { stripeServerClient, initStripeClient }

export async function getBundleDownloadUrl(filename: string) {
  const response = await fetch(process.env.WEBAPPBOOST_BUNDLE_SERVICE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.WEBAPPBOOST_BUNDLE_SERVICE_API_TOKEN}`
    },
    body: JSON.stringify({
      expirySeconds: 172800, // 48h
      filename
    })
  })

  const body: { url: string } = await response.json()

  return body.url
}
