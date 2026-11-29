import {
  Html,
  Body,
  Tailwind,
  Head,
  Container,
  Hr,
  Text,
  Font
} from '@react-email/components'
import * as React from 'react'
import tailwindConfig from '@webappboost/tailwind-config-custom'

type LayoutProps = {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  return (
    <Html lang="en">
      <Head />
      <Font
        fontFamily="Inter"
        // Not all email clients support web fonts.
        fallbackFontFamily={['Arial', 'sans-serif']}
        webFont={{
          url: 'https://fonts.googleapis.com/css2?family=Inter:wght@200..800&display=swap',
          format: 'woff2'
        }}
      />
      <Tailwind config={tailwindConfig}>
        <Body className="mx-auto my-auto bg-white px-2 font-sans">
          <Container className="mx-auto my-[40px] max-w-[465px] rounded border border-solid border-[#e5e7eb] p-[20px]">
            {children}
            <Hr className="mx-0 my-[24px] w-full border border-solid border-[#e5e7eb]" />
            <Text className="text-[12px] leading-[24px] text-[#6b7280]">
              If you were not expecting this email, you can ignore this email.
              If you are concerned about your account&lsquo;s safety, please get
              in touch with us.
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  )
}
