'use server'

import { sendgridClient } from '@product/lib/emails'
import { ContactSchema } from '@product/lib/schemas'
import { z } from 'zod'

export async function subscribeAction(values: z.infer<typeof ContactSchema>) {
  const validatedFields = ContactSchema.safeParse(values)

  if (!validatedFields.success) {
    return { error: 'Invalid email.' }
  }

  const { email } = validatedFields.data

  await sendgridClient.addContactsToMarketingLists(
    [{ email }],
    [process.env.SENDGRID_NEWSLETTER_LIST_ID]
  )

  return { success: 'Thank you for subscribing.' }
}
