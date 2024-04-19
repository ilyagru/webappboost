import SignUpForm from '@product/components/forms/sign-up-form'
import { Suspense } from 'react'

export default function SignUpPage() {
  return (
    <Suspense>
      <SignUpForm />
    </Suspense>
  )
}
