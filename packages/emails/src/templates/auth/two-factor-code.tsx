import { Text, Heading } from '@react-email/components'
import Layout from '../../components/layout'

type TwoFactorCodeProps = {
  code: string
}

export default function TwoFactorCode({ code }: TwoFactorCodeProps) {
  return (
    <Layout>
      <Heading className="mx-0 my-[32px] p-0 text-center text-[24px] font-normal text-black">
        Hello
      </Heading>
      <Text className="text-[16px] leading-[24px] text-black">
        Your 2FA code is <span className="font-bold">{code}</span>.
      </Text>
    </Layout>
  )
}
