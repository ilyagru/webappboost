import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  P
} from '@webappboost/ui'
import { Link } from '@product/lib/intl'
import { ReactNode } from 'react'

interface AuthCardWrapperProps {
  children: ReactNode
  title: string
  description: string
  backButtonLabel: string
  backButtonHref: string
  showTerms?: boolean
}

export default function AuthCardWrapper({
  children,
  title,
  description,
  backButtonLabel,
  backButtonHref,
  showTerms = true
}: AuthCardWrapperProps) {
  return (
    <Card className="mx-auto w-[400px]">
      <CardHeader>
        <CardTitle className="text-2xl">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>{children}</CardContent>
      {showTerms && (
        <p className="text-muted-foreground mt-0 px-14 pt-0 text-center text-xs">
          By clicking continue, you agree to our{' '}
          <Link
            href="/terms-of-service"
            className="text-primary font-medium underline underline-offset-4"
          >
            Terms of Service
          </Link>{' '}
          and{' '}
          <Link
            href="/privacy-policy"
            className="text-primary font-medium underline underline-offset-4"
          >
            Privacy Policy
          </Link>
          .
        </p>
      )}
      <CardFooter>
        <P className="mt-6">
          <Link
            href={backButtonHref}
            className="text-muted-foreground text-sm underline underline-offset-4"
          >
            {backButtonLabel}
          </Link>
        </P>
      </CardFooter>
    </Card>
  )
}
