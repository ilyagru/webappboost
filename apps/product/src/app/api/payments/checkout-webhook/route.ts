import { stripeServerClient } from '@product/lib/payments'
import { headers } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'
import { sendgridClient, sendgridEmailClient } from '@product/lib/emails'
import config from '@product/config'

export async function POST(req: NextRequest) {
  try {
    const body = await req.text()
    // Learn more: verify events are sent from Stripe  — https://stripe.com/docs/webhooks#verify-events.
    const signature = headers().get('stripe-signature')

    if (signature) {
      stripeServerClient.onCheckoutSessionComplete(
        body,
        signature,
        process.env.STRIPE_WEBHOOK_SECRET,
        async (customerEmail, tier) => {
          if (tier === 'basic') {
            // Save the customer.
            await sendgridClient.addContactsToMarketingLists(
              [{ email: customerEmail }],
              [process.env.SENDGRID_BASIC_BUNDLE_CUSTOMERS_LIST_ID]
            )
            // Send the download link.
            await sendgridEmailClient.sendDownloadLinkEmail(
              process.env.BASIC_TIER_DOWNLOAD_URL,
              `Your ${config.appName} download link`,
              customerEmail,
              `Ilya from ${config.appName} <${config.supportEmail}>`
            )
          }

          if (tier === 'pro') {
            // Save the customer.
            await sendgridClient.addContactsToMarketingLists(
              [{ email: customerEmail }],
              [process.env.SENDGRID_PRO_BUNDLE_CUSTOMERS_LIST_ID]
            )
            // Send the download link.
            await sendgridEmailClient.sendDownloadLinkEmail(
              process.env.PRO_TIER_DOWNLOAD_URL,
              `Your ${config.appName} download link!`,
              customerEmail,
              `Ilya from ${config.appName} <${config.supportEmail}>`
            )
          }
        }
      )
    }

    return NextResponse.json(
      { success: true },
      {
        status: 200,
        headers: {
          'Access-Control-Allow-Methods': 'POST, HEAD'
        }
      }
    )
  } catch (error) {
    return NextResponse.json(
      { success: false, message: (error as Error).message },
      { status: 500 }
    )
  }
}
