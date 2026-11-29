import * as React from 'react'
import { type VariantProps, cva } from 'class-variance-authority'
import { classNames } from '../utils'

const inputVariants = cva(
  'border-input bg-background placeholder:text-muted-foreground focus-visible:ring-ring flex h-9 w-full rounded-md border px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:outline-none focus-visible:ring-1 disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      inputSize: {
        default: 'h-9 px-3 py-1',
        sm: 'h-8 rounded-md px-2 text-xs',
        lg: 'h-10 rounded-md px-3'
      }
    },
    defaultVariants: {
      inputSize: 'default'
    }
  }
)

export interface InputProps
  extends
    React.InputHTMLAttributes<HTMLInputElement>,
    VariantProps<typeof inputVariants> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, inputSize, ...props }, ref) => (
    <input
      type={type}
      className={classNames(inputVariants({ inputSize, className }))}
      ref={ref}
      {...props}
    />
  )
)

Input.displayName = 'Input'

export { Input, inputVariants }
