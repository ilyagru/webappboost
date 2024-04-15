'use client'

import * as z from 'zod'
import { useState, useTransition } from 'react'
import { useSearchParams } from 'next/navigation'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  useForm,
  Button,
  AlertTitle,
  Alert,
  AlertDescription
} from '@webappboost/ui'
import CardWrapper from '@product/components/auth-card-wrapper'
import { NewPasswordSchema } from '@product/lib/schemas'
import { newPasswordAction } from '@product/actions/auth/new-password'

export default function NewPasswordForm() {
  const [error, setError] = useState<string>()
  const [success, setSuccess] = useState<string>()
  const [isPending, startTransition] = useTransition()
  const searchParams = useSearchParams()
  const token = searchParams?.get('token')

  const form = useForm<z.infer<typeof NewPasswordSchema>>({
    resolver: zodResolver(NewPasswordSchema),
    defaultValues: {
      password: ''
    }
  })

  const onSubmit = (values: z.infer<typeof NewPasswordSchema>) => {
    setError(undefined)
    setSuccess(undefined)

    startTransition(async () => {
      try {
        const data = await newPasswordAction(values, token)

        form.reset()

        if (data?.error) {
          setError(data.error)
        }

        if (data?.success) {
          setSuccess(data.success)
        }
      } catch {
        setError('Something went wrong.')
      }
    })
  }

  return (
    <CardWrapper
      title="Enter a new password"
      description="Enter a new password below."
      backButtonLabel="Back to Sign In"
      backButtonHref="/auth/sign-in"
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem className="grid gap-2">
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    disabled={isPending}
                    placeholder="******"
                    type="password"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {error && (
            <Alert variant="destructive">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          {success && (
            <Alert>
              <AlertTitle>Success</AlertTitle>
              <AlertDescription>{success}</AlertDescription>
            </Alert>
          )}

          <Button loading={isPending} type="submit" className="w-full">
            Reset password
          </Button>
        </form>
      </Form>
    </CardWrapper>
  )
}
