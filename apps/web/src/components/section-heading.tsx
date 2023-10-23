import { H2 } from '@nextcdkturborepo/ui'
import { ReactNode } from 'react'

type SectionHeadingProps = {
  headingId: string
  title: string
  description: ReactNode
}

export default function SectionHeading({
  headingId,
  title,
  description
}: SectionHeadingProps) {
  return (
    <div className="mb-10 md:mb-16">
      <H2
        id={headingId}
        className="text-foreground mb-4 text-2xl font-bold md:mb-6 md:text-center lg:text-3xl"
      >
        {title}
      </H2>
      <p className="text-muted-foreground mx-auto max-w-screen-md md:text-center md:text-lg">
        {description}
      </p>
    </div>
  )
}
