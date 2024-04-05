'use server'

import * as z from 'zod'
import {
  createUser,
  generateVerificationTokenByEmail,
  getUserByEmail,
  hashPassword
} from '@webappboost/database'
import { sendgridEmailClient } from '@product/lib/emails'
import { SignUpSchema } from '@product/lib/schemas'

export const signUpAction = async (values: z.infer<typeof SignUpSchema>) => {
  const validatedFields = SignUpSchema.safeParse(values)

  if (!validatedFields.success) {
    return { error: 'Invalid fields.' }
  }

  const { email, password, name } = validatedFields.data
  const hashedPassword = await hashPassword(password)

  const existingUser = await getUserByEmail(email)

  if (existingUser) {
    return { error: 'Email already in use.' }
  }

  await createUser(name, email, hashedPassword)

  const verificationToken = await generateVerificationTokenByEmail(email)
  await sendgridEmailClient.sendVerificationEmail(
    verificationToken.token,
    verificationToken.email
  )

  return { success: 'Confirmation email has been sent.' }
}
