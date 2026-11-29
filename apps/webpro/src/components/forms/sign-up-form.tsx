'use client'

import * as z from 'zod'
import { useState, useTransition } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  Input,
  useForm,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Button,
  Alert,
  AlertTitle,
  AlertDescription
} from '@webappboost/ui'
import AuthCardWrapper from '@webpro/components/auth-card-wrapper'
import { signUpAction } from '@webpro/actions/auth/sign-up'
import { SignUpSchema } from '@webpro/lib/schemas'
import { signInWithAction } from '@webpro/actions/auth/sign-in-with'
import GoogleLogo from '@webpro/components/logos/google-logo'

export default function SignUpForm() {
  const [error, setError] = useState<string>()
  const [success, setSuccess] = useState<string>()
  const [isPending, startTransition] = useTransition()

  const form = useForm<z.infer<typeof SignUpSchema>>({
    resolver: zodResolver(SignUpSchema),
    defaultValues: {
      email: '',
      password: '',
      name: ''
    }
  })

  const onSubmit = (values: z.infer<typeof SignUpSchema>) => {
    setError(undefined)
    setSuccess(undefined)

    startTransition(async () => {
      try {
        const data = await signUpAction(values)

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
      title="Create an account"
      description="Enter your email below to create your account."
      backButtonLabel="Already have an account?"
      backButtonHref="/auth/sign-in"
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem className="grid gap-2">
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    disabled={isPending}
                    placeholder="John Doe"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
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
            Create an account
          </Button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="border-border w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background text-muted-foreground px-2">
                Or continue with
              </span>
            </div>
          </div>
          <Button
            variant="outline"
            type="button"
            className="w-full"
            loading={isPending}
            onClick={() => signInWithAction('google')}
          >
            <GoogleLogo className="fill-foreground mr-2 h-4 w-4" />
            Sign Up with Google
          </Button>
        </form>
      </Form>
    </AuthCardWrapper>
  )
}
