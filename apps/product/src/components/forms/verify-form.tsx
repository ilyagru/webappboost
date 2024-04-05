'use client'

import { useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import AuthCardWrapper from '@product/components/auth-card-wrapper'
import { verifyAction } from '@product/actions/auth/verify'
import { Alert, AlertDescription, AlertTitle, Icons } from '@webappboost/ui'

export default function VerifyForm() {
  const [error, setError] = useState<string>()
  const [success, setSuccess] = useState<string>()
  const searchParams = useSearchParams()

  const token = searchParams?.get('token')

  const onSubmit = useCallback(async () => {
    if (success || error) {
      return
    }

    if (!token) {
      setError('Verification token is missing.')
      return
    }

    try {
      const data = await verifyAction(token)

      if (data?.error) {
        setError(data.error)
      }

      if (data?.success) {
        setSuccess(data.success)
      }
    } catch {
      setError('Something went wrong.')
    }
  }, [token, success, error])

  useEffect(() => {
    onSubmit()
  }, [onSubmit])

  return (
    <AuthCardWrapper
      title="Confirming your email"
      description="After successful confirmation, you can now sign in."
      backButtonLabel="Back to Sign In"
      backButtonHref="/auth/sign-in"
      showTerms={false}
    >
      <div className="flex w-full items-center justify-center">
        {!success && !error && (
          <div className="flex h-11 items-center justify-center">
            <Icons.Loader2Icon className="mr-2 h-4 w-4 animate-spin" />
            <p>Loading...</p>
          </div>
        )}

        {success && (
          <Alert>
            <AlertTitle>Success</AlertTitle>
            <AlertDescription>{success}</AlertDescription>
          </Alert>
        )}
        {!success && error && (
          <Alert variant="destructive">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
      </div>
    </AuthCardWrapper>
  )
}
