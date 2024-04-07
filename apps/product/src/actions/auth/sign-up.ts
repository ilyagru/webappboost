'use server'

import * as z from 'zod'
import {
  createUser,
  generateVerificationTokenByEmailAndId,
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

  const createdUser = await createUser(name, email, hashedPassword)

  if (!createdUser) {
    return { error: 'Unable to create a new user.' }
  }

  const verificationToken = await generateVerificationTokenByEmailAndId(
    email,
    createdUser.id
  )
  await sendgridEmailClient.sendVerificationEmail(
    verificationToken.token,
    verificationToken.email
  )

  return { success: 'Confirmation email has been sent.' }
}
