import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import {
  ExclamationTriangleIcon,
  CheckCircledIcon
} from '@radix-ui/react-icons'
import { classNames } from '../utils'

const alertVariants = cva(
  '[&>svg]:text-foreground relative w-full rounded-md border px-4 py-3 text-sm [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:translate-y-[-4px] [&>svg~*]:pl-7',
  {
    variants: {
      variant: {
        default: 'bg-background text-foreground',
        destructive:
          'border-destructive/50 text-destructive dark:border-destructive [&>svg]:text-destructive'
      }
    },
    defaultVariants: {
      variant: 'default'
    }
  }
)

const Alert = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof alertVariants>
>(({ className, variant = 'default', children, ...props }, ref) => (
  <div
    ref={ref}
    role="alert"
    className={classNames(alertVariants({ variant }), className)}
    {...props}
  >
    {variant === 'default' && <CheckCircledIcon className="h-4 w-4" />}
    {variant === 'destructive' && (
      <ExclamationTriangleIcon className="h-4 w-4" />
    )}
    {children}
  </div>
))

Alert.displayName = 'Alert'

const AlertTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, children, ...props }, ref) => (
  <h5
    ref={ref}
    className={classNames(
      'mb-1 font-medium leading-none tracking-tight',
      className
    )}
    {...props}
  >
    {children}
  </h5>
))

AlertTitle.displayName = 'AlertTitle'

const AlertDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={classNames('text-sm [&_p]:leading-relaxed', className)}
    {...props}
  />
))

AlertDescription.displayName = 'AlertDescription'

export { Alert, AlertTitle, AlertDescription }
