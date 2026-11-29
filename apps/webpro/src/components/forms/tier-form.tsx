'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { createCheckoutSessionAction } from '@webpro/actions/payments/create-checkout-session'
import { initStripeClient } from '@webpro/lib/payments'
import { CheckoutSessionSchema } from '@webpro/lib/schemas'
import { UserTier } from '@webappboost/database'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  Input,
  useForm,
  useToast
} from '@webappboost/ui'
import { ReactNode, useTransition } from 'react'
import { z } from 'zod'

type TierFormProps = {
  tier: UserTier
  children: ReactNode
}

export default function TierForm({ tier, children }: TierFormProps) {
  const { toast } = useToast()
  const [isPending, startTransition] = useTransition()

  const form = useForm<z.infer<typeof CheckoutSessionSchema>>({
    resolver: zodResolver(CheckoutSessionSchema),
    defaultValues: {
      tier
    }
  })

  async function onSubmit(values: z.infer<typeof CheckoutSessionSchema>) {
    startTransition(async () => {
      try {
        await initStripeClient()

        const data = await createCheckoutSessionAction(values)

        if (data?.error) {
          toast({
            title: 'Error',
            description: data.error
          })
        }
      } catch {
        toast({
          title: 'Error',
          description: 'Something went wrong. Please try again in a moment.',
          variant: 'destructive'
        })
      }
    })
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FormField
          control={form.control}
          name="tier"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input type="hidden" required disabled={isPending} {...field} />
              </FormControl>
            </FormItem>
          )}
        />
        {children}
      </form>
    </Form>
  )
}
