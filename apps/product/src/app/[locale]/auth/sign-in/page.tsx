import SignInForm from '@product/components/forms/sign-in-form'
import { Suspense } from 'react'

export default function SignUpPage() {
  return (
    <Suspense>
      <SignInForm />
    </Suspense>
  )
}
