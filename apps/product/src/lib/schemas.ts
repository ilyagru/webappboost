import { UserRole } from '@webappboost/database'
import { Tier } from '@webappboost/payments'
import { z } from 'zod'

export const ContactSchema = z.object({
  email: z.string().email()
})

export const CheckoutSessionSchema = z.object({
  tier: z.nativeEnum(Tier)
})

export const SignInSchema = z.object({
  email: z.string().email({
    message: 'Email is required'
  }),
  password: z.string().min(1, {
    message: 'Password is required'
  }),
  code: z.optional(z.string())
})

export const SignUpSchema = z.object({
  email: z.string().email({
    message: 'Email is required'
  }),
  password: z.string().min(6, {
    message: 'Minimum 6 characters required'
  }),
  name: z.string().min(1, {
    message: 'Name is required'
  })
})

export const ResetPasswordSchema = z.object({
  email: z.string().email({
    message: 'Email is required'
  })
})

export const NewPasswordSchema = z.object({
  password: z.string().min(6, {
    message: 'Minimum of 6 characters required'
  })
})

export const ProfileSchema = z
  .object({
    name: z.optional(z.string()),
    email: z.optional(z.string().email()),
    isTwoFactorEnabled: z.optional(z.boolean()),
    role: z.enum([UserRole.ADMIN, UserRole.USER]),
    password: z.optional(z.string().min(6)),
    newPassword: z.optional(z.string().min(6))
  })
  .refine(
    (data) => {
      if (data.password && !data.newPassword) {
        return false
      }

      return true
    },
    {
      message: 'New password is required!',
      path: ['newPassword']
    }
  )
  .refine(
    (data) => {
      if (data.newPassword && !data.password) {
        return false
      }

      return true
    },
    {
      message: 'Password is required',
      path: ['password']
    }
  )

export const CompletionOptionsSchema = z.object({
  model: z.string(),
  temperature: z.optional(z.union([z.number(), z.literal('')])),
  topP: z.optional(z.union([z.number(), z.literal('')])),
  maxTokens: z.optional(z.union([z.number(), z.literal('')])),
  initialMessage: z.optional(
    z.object({
      role: z.string(),
      content: z.string()
    })
  )
})
