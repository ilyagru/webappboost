'use server'

import { sendgridClient } from '@product/lib/emails'

export async function subscribeAction(email: string) {
  await sendgridClient.addContactsToMarketingLists(
    [{ email }],
    [process.env.SENDGRID_NEWSLETTER_LIST_ID]
  )

  return { success: 'Thank you for subsribing.' }
}
