import AuthCardWrapper from '@product/components/auth-card-wrapper'
import { Alert, AlertDescription, AlertTitle } from '@webappboost/ui'
import { setRequestLocale } from '@product/lib/intl'

type AuthErrorPageProps = {
  params: { locale: string }
}

export default function AuthErrorPage({
  params: { locale }
}: AuthErrorPageProps) {
  setRequestLocale(locale)

  return (
    <AuthCardWrapper
      title="Sign Error"
      description="You were not signed in."
      backButtonLabel="Back to Sign In"
      backButtonHref="/auth/sign-in"
      showTerms={false}
    >
      <div className="flex w-full items-center justify-center">
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>Something went wrong.</AlertDescription>
        </Alert>
      </div>
    </AuthCardWrapper>
  )
}
