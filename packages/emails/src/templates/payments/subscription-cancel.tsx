import { Text, Heading } from '@react-email/components'
import Layout from '../../components/layout'

export default function SubscriptionCancel() {
  return (
    <Layout>
      <Heading className="mx-0 my-[32px] p-0 text-center text-[24px] font-normal text-black">
        Hello
      </Heading>
      <Text className="text-[16px] leading-[24px] text-black">
        Your subscription has been cancelled. The remaining balance will be
        refunded.
      </Text>
    </Layout>
  )
}
