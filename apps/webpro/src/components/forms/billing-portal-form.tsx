'use client'

import { Button, Form, Icons, useForm, useToast } from '@webappboost/ui'
import { useTransition } from 'react'
import { createBillingPortalSessionAction } from '@webpro/actions/payments/create-billing-portal'

export default function BillingPortalForm() {
  const { toast } = useToast()
  const [isPending, startTransition] = useTransition()

  const form = useForm()

  async function onSubmit() {
    startTransition(async () => {
      try {
        const data = await createBillingPortalSessionAction()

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
        <Button
          size="sm"
          variant="secondary"
          loading={isPending}
          className="gap-1"
          type="submit"
        >
          Manage your subscription
          <Icons.ArrowUpRightIcon className="h-4 w-4" />
        </Button>
      </form>
    </Form>
  )
}
