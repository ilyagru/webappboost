'use server'

import { ContactSchema } from '@web-basic/lib/schemas'
import { z } from 'zod'

export async function subscribeAction(values: z.infer<typeof ContactSchema>) {
  const validatedFields = ContactSchema.safeParse(values)

  if (!validatedFields.success) {
    return { error: 'Invalid email.' }
  }

  return { success: 'Thank you for subscribing.' }
}
