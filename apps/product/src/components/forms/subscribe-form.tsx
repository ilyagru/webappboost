'use client'

import * as z from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  Button,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  classNames,
  useForm,
  useToast
} from '@webappboost/ui'
import { ContactSchema } from '@product/lib/schemas'
import { useTransition } from 'react'
import { subscribeAction } from '@product/actions/emails/subscribe'
import { useTranslations } from 'next-intl'

type SubscribeFormProps = {
  className?: string
}

export default function SubscribeForm({ className }: SubscribeFormProps) {
  const { toast } = useToast()
  const [isPending, startTransition] = useTransition()
  const t = useTranslations('Site.IndexPage.Newsletter.form')

  const form = useForm<z.infer<typeof ContactSchema>>({
    resolver: zodResolver(ContactSchema),
    defaultValues: {
      email: ''
    }
  })

  async function onSubmit(values: z.infer<typeof ContactSchema>) {
    startTransition(async () => {
      try {
        const data = await subscribeAction(values)

        form.reset()

        if (data?.success) {
          toast({
            title: t('successTitle'),
            description: data.success
          })
        }

        if (data?.error) {
          toast({
            title: t('errorTitle'),
            description: data.error
          })
        }
      } catch {
        toast({
          title: t('errorTitle'),
          description: t('errorDescription'),
          variant: 'destructive'
        })
      }
    })
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className={classNames(
          'flex w-full max-w-full items-center space-x-2',
          className
        )}
      >
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem className="w-full">
              <FormLabel className="hidden">Email</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="email"
                  inputSize="lg"
                  required
                  className="bg-secondary text-secondary-foreground mr-2 max-w-full shadow-sm focus-visible:ring-blue-500"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button
          size="lg"
          variant="secondary"
          className="shrink-0"
          type="submit"
          loading={isPending}
        >
          {t('subscribeButton')}
        </Button>
      </form>
    </Form>
  )
}
