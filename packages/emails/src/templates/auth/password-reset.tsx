import { Link, Text, Heading } from '@react-email/components'
import Layout from '../../components/layout'

type PasswordResetProps = {
  resetUrl: string
}

export default function PasswordReset({ resetUrl }: PasswordResetProps) {
  return (
    <Layout>
      <Heading className="mx-0 my-[32px] p-0 text-center text-[24px] font-normal text-black">
        Hello
      </Heading>
      <Text className="text-[16px] leading-[24px] text-black">
        Click <Link href={resetUrl}>here</Link> to reset your password.
      </Text>
    </Layout>
  )
}
