import { getBundleDownloadUrl, stripeServerClient } from '@product/lib/payments'
import { headers } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'
import { sendgridClient, sendgridEmailClient } from '@product/lib/emails'
import config from '@product/config'

export async function POST(req: NextRequest) {
  try {
    const body = await req.text()
    // Learn more: verify events are sent from Stripe  — https://stripe.com/docs/webhooks#verify-events.
    const signature = headers().get('stripe-signature')

    if (!signature) {
      throw new Error('Stripe signature is missing.')
    }

    await stripeServerClient.onCheckoutSessionComplete(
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

          // Generate the expiring download link.
          const downloadUrl = await getBundleDownloadUrl(
            'webappboost-basic.zip'
          )

          // Send the download link.
          await sendgridEmailClient.sendDownloadLinkEmail(
            downloadUrl,
            `Your ${config.appName} Basic download link`,
            customerEmail,
            {
              templateId: process.env.SENDGRID_DOWNLOAD_URL_TEMPLATE_ID,
              unsubscribeGroupIds: [
                Number(process.env.SENDGRID_UNSUBSCRIBE_GROUP_ID),
                Number(process.env.SENDGRID_UNSUBSCRIBE_GROUP_ID_2)
              ]
            }
          )
        }

        if (tier === 'pro') {
          // Save the customer.
          await sendgridClient.addContactsToMarketingLists(
            [{ email: customerEmail }],
            [process.env.SENDGRID_PRO_BUNDLE_CUSTOMERS_LIST_ID]
          )

          // Generate the expiring download link.
          const downloadUrl = await getBundleDownloadUrl('webappboost-pro.zip')

          // Send the download link.
          await sendgridEmailClient.sendDownloadLinkEmail(
            downloadUrl,
            `Your ${config.appName} Pro download link`,
            customerEmail,
            {
              templateId: process.env.SENDGRID_DOWNLOAD_URL_TEMPLATE_ID,
              unsubscribeGroupIds: [
                Number(process.env.SENDGRID_UNSUBSCRIBE_GROUP_ID),
                Number(process.env.SENDGRID_UNSUBSCRIBE_GROUP_ID_2)
              ]
            }
          )
        }
      }
    )

    return NextResponse.json(
      { success: 'Checkout is successfull.' },
      {
        status: 200,
        headers: {
          'Access-Control-Allow-Methods': 'POST, HEAD'
        }
      }
    )
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 500 }
    )
  }
}
