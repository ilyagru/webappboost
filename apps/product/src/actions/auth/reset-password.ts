'use server'

import * as z from 'zod'
import {
  generatePasswordResetTokenByEmail,
  getUserByEmail
} from '@webappboost/database'
import { ResetPasswordSchema } from '@product/lib/schemas'
import { sendgridEmailClient } from '@product/lib/emails'

export const resetPasswordAction = async (
  values: z.infer<typeof ResetPasswordSchema>
) => {
  const validatedFields = ResetPasswordSchema.safeParse(values)

  if (!validatedFields.success) {
    return { error: 'Invalid email.' }
  }

  const { email } = validatedFields.data

  const existingUser = await getUserByEmail(email)

  if (!existingUser) {
    return { error: 'Email not found.' }
  }

  const passwordResetToken = await generatePasswordResetTokenByEmail(email)
  await sendgridEmailClient.sendPasswordResetEmail(
    passwordResetToken.token,
    passwordResetToken.email
  )

  return { success: 'Reset email has been sent.' }
}
