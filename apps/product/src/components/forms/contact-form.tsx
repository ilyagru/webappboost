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

type ContactFormProps = {
  className?: string
}

export default function ContactForm({ className }: ContactFormProps) {
  const { toast } = useToast()
  const [isPending, startTransition] = useTransition()

  const form = useForm<z.infer<typeof ContactSchema>>({
    resolver: zodResolver(ContactSchema),
    defaultValues: {
      email: ''
    }
  })

  async function onSubmit(values: z.infer<typeof ContactSchema>) {
    startTransition(async () => {
      try {
        // Save user's email.
        const response = await fetch('/api/subscribe', {
          method: 'POST',
          body: JSON.stringify({ email: values.email }),
          headers: {
            'content-type': 'application/json'
          }
        })

        if (response.ok) {
          form.reset()
          toast({
            title: "You're in!",
            description: 'Thank you for subsribing.'
          })
        }

        toast({
          title: 'Error',
          description: 'Something went wrong. Please try again in a moment.',
          variant: 'destructive'
        })
      } catch (error) {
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
          Join now
        </Button>
      </form>
    </Form>
  )
}
