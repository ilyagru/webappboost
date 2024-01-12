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

    if (!signature) {
      throw new Error('Missing Stripe signature')
    }

    // TODO: remove console
    console.log('checkout-webhook: body and signature', body, signature)

    stripeServerClient.onCheckoutSessionComplete(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET,
      async (customerEmail, tier) => {
        console.log(
          'checkout-webhook: onCheckoutSessionComplete ',
          customerEmail,
          tier
        )

        if (tier === 'basic') {
          console.log('checkout-webhook: tier===basic')

          // Save the customer.
          const listResponse = await sendgridClient.addContactsToMarketingLists(
            [{ email: customerEmail }],
            [process.env.SENDGRID_BASIC_BUNDLE_CUSTOMERS_LIST_ID]
          )

          console.log(
            'checkout-webhook: listResponse, ',
            listResponse,
            JSON.stringify(listResponse)
          )

          // Send the download link.
          const sendResponse = await sendgridEmailClient.sendDownloadLinkEmail(
            process.env.BASIC_TIER_DOWNLOAD_URL,
            `Your ${config.appName} download link`,
            customerEmail,
            `Ilya from ${config.appName} <${config.supportEmail}>`
          )

          console.log(
            'checkout-webhook: sendResponse, ',
            sendResponse,
            JSON.stringify(sendResponse)
          )
        }

        if (tier === 'pro') {
          console.log('checkout-webhook: tier===pro')

          // Save the customer.
          await sendgridClient.addContactsToMarketingLists(
            [{ email: customerEmail }],
            [process.env.SENDGRID_PRO_BUNDLE_CUSTOMERS_LIST_ID]
          )
          // Send the download link.
          await sendgridEmailClient.sendComingSoonEmail(
            `Your ${config.appName} preorder confirmation`,
            customerEmail,
            `Ilya from ${config.appName} <${config.supportEmail}>`
          )
        }
      }
    )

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
