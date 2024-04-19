'use client'

import * as z from 'zod'
import { useState, useTransition } from 'react'
import { useSearchParams } from 'next/navigation'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from '@product/lib/intl'
import {
  useForm,
  Input,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Button,
  Alert,
  AlertTitle,
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  FormDescription,
  AlertDescription
} from '@webappboost/ui'
import AuthCardWrapper from '@product/components/auth-card-wrapper'
import { signInAction } from '@product/actions/auth/sign-in'
import { SignInSchema } from '@product/lib/schemas'
import { signInWithAction } from '@product/actions/auth/sign-in-with'
import GoogleLogo from '@product/components/logos/google-logo'

export default function SignInForm() {
  const [showTwoFactor, setShowTwoFactor] = useState(false)
  const [error, setError] = useState<string>()
  const [success, setSuccess] = useState<string>()
  const [isPending, startTransition] = useTransition()
  const searchParams = useSearchParams()

  const callbackUrl = searchParams?.get('callbackUrl')
  const urlError =
    searchParams?.get('error') === 'OAuthAccountNotLinked'
      ? 'Email is already in use with a different provider.'
      : undefined

  const form = useForm<z.infer<typeof SignInSchema>>({
    resolver: zodResolver(SignInSchema),
    defaultValues: {
      email: '',
      password: ''
    }
  })

  const onSubmit = (values: z.infer<typeof SignInSchema>) => {
    setError(undefined)
    setSuccess(undefined)

    startTransition(async () => {
      try {
        const data = await signInAction(values, callbackUrl)

        if (data?.error) {
          setError(data.error)
        }

        if (data?.success) {
          form.reset()
          setSuccess(data.success)
        }

        if (data?.twoFactor) {
          setShowTwoFactor(true)
        }
      } catch {
        setError('Something went wrong.')
      }
    })
  }

  return (
    <AuthCardWrapper
      title="Welcome back"
      description="Enter your email below to log in to your account."
      backButtonLabel="Don't have an account?"
      backButtonHref="/auth/sign-up"
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {showTwoFactor && (
            <FormField
              control={form.control}
              name="code"
              render={({ field }) => (
                <FormItem className="grid gap-2">
                  <FormLabel>Two-Factor Code</FormLabel>
                  <FormControl>
                    <InputOTP maxLength={6} disabled={isPending} {...field}>
                      <InputOTPGroup>
                        <InputOTPSlot index={0} />
                        <InputOTPSlot index={1} />
                        <InputOTPSlot index={2} />
                        <InputOTPSlot index={3} />
                        <InputOTPSlot index={4} />
                        <InputOTPSlot index={5} />
                      </InputOTPGroup>
                    </InputOTP>
                  </FormControl>
                  <FormDescription>
                    Please enter the Two-Factor code sent to your email.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}

          {!showTwoFactor && (
            <>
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
                    <Button
                      size="sm"
                      variant="link"
                      asChild
                      className="w-full justify-start px-0 font-normal"
                    >
                      <Link href="/auth/reset-password">Forgot password?</Link>
                    </Button>
                  </FormItem>
                )}
              />
            </>
          )}

          {(error || urlError) && (
            <Alert variant="destructive">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error || urlError}</AlertDescription>
            </Alert>
          )}
          {success && (
            <Alert>
              <AlertTitle>Success</AlertTitle>
              <AlertDescription>{success}</AlertDescription>
            </Alert>
          )}

          <Button loading={isPending} type="submit" className="w-full">
            {showTwoFactor ? 'Confirm' : 'Sign in'}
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
            onClick={() => signInWithAction('google', callbackUrl)}
          >
            <GoogleLogo className="fill-foreground mr-2 h-4 w-4" />
            Sign In with Google
          </Button>
        </form>
      </Form>
    </AuthCardWrapper>
  )
}
