import SignUpForm from '@webpro/components/forms/sign-up-form'
import { Suspense } from 'react'

export default function SignUpPage() {
  return (
    <Suspense>
      <SignUpForm />
    </Suspense>
  )
}
