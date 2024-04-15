'use client'

import * as z from 'zod'
import { useState, useTransition } from 'react'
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
  Alert,
  AlertTitle,
  AlertDescription
} from '@webappboost/ui'
import AuthCardWrapper from '@product/components/auth-card-wrapper'
import { resetPasswordAction } from '@product/actions/auth/reset-password'
import { ResetPasswordSchema } from '@product/lib/schemas'

export default function ResetPasswordForm() {
  const [error, setError] = useState<string>()
  const [success, setSuccess] = useState<string>()
  const [isPending, startTransition] = useTransition()

  const form = useForm<z.infer<typeof ResetPasswordSchema>>({
    resolver: zodResolver(ResetPasswordSchema),
    defaultValues: {
      email: ''
    }
  })

  const onSubmit = (values: z.infer<typeof ResetPasswordSchema>) => {
    setError(undefined)
    setSuccess(undefined)

    startTransition(async () => {
      try {
        const data = await resetPasswordAction(values)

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
    <AuthCardWrapper
      title="Forgot your password?"
      description="Enter your email to get reset password link."
      backButtonLabel="Back to Sign In"
      backButtonHref="/auth/login"
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="grid gap-2">
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    disabled={isPending}
                    placeholder="john.doe@example.com"
                    type="email"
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
            Send reset email
          </Button>
        </form>
      </Form>
    </AuthCardWrapper>
  )
}
