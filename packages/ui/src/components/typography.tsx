import * as React from 'react'
import { cn } from '../utils'

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {}

export function H1({ className, children, ...props }: HeadingProps) {
  return (
    <h1
      className={cn(
        'scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl',
        className
      )}
      {...props}
    >
      {children}
    </h1>
  )
}

H1.displayName = 'Heading1'

export function H2({ className, children, ...props }: HeadingProps) {
  return (
    <h2
      className={cn(
        'scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight transition-colors first:mt-0',
        className
      )}
      {...props}
    >
      {children}
    </h2>
  )
}

H2.displayName = 'Heading2'

export function H3({ className, children, ...props }: HeadingProps) {
  return (
    <h3
      className={cn(
        'scroll-m-20 text-2xl font-semibold tracking-tight',
        className
      )}
      {...props}
    >
      {children}
    </h3>
  )
}

H3.displayName = 'Heading3'

export function H4({ className, children, ...props }: HeadingProps) {
  return (
    <h4
      className={cn(
        'scroll-m-20 text-xl font-semibold tracking-tight',
        className
      )}
      {...props}
    >
      {children}
    </h4>
  )
}

H4.displayName = 'Heading4'

interface ParagraphProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export function P({ className, children, ...props }: ParagraphProps) {
  return (
    <p
      className={cn('leading-7 [&:not(:first-child)]:mt-6', className)}
      {...props}
    >
      {children}
    </p>
  )
}

P.displayName = 'Paragraph'

interface BlockquoteProps extends React.HTMLAttributes<HTMLQuoteElement> {}

export function Blockquote({ className, children, ...props }: BlockquoteProps) {
  return (
    <blockquote
      className={cn('mt-6 border-l-2 pl-6 italic', className)}
      {...props}
    >
      {children}
    </blockquote>
  )
}

Blockquote.displayName = 'Blockquote'

interface UListProps extends React.HTMLAttributes<HTMLUListElement> {}

export function Ul({ className, children, ...props }: UListProps) {
  return (
    <ul className={cn('my-6 ml-6 list-disc [&>li]:mt-2', className)} {...props}>
      {children}
    </ul>
  )
}

Ul.displayName = 'Ulist'

interface OListProps extends React.HTMLAttributes<HTMLOListElement> {}

export function Ol({ className, children, ...props }: OListProps) {
  return (
    <ol
      className={(cn('my-6 ml-6 list-disc [&>li]:mt-2'), className)}
      {...props}
    >
      {children}
    </ol>
  )
}

Ul.displayName = 'Olist'

interface InlineCodeProps extends React.HTMLAttributes<HTMLElement> {}

export function InlineCode({ className, children, ...props }: InlineCodeProps) {
  return (
    <code
      className={cn(
        'bg-muted relative rounded px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold',
        className
      )}
      {...props}
    >
      {children}
    </code>
  )
}

InlineCode.displayName = 'Code'

interface SmallProps extends React.HTMLAttributes<HTMLElement> {}

export function Small({ className, children, ...props }: SmallProps) {
  return (
    <small
      className={cn('text-sm font-medium leading-none', className)}
      {...props}
    >
      {children}
    </small>
  )
}

InlineCode.displayName = 'Small'
