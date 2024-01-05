import emailClient from '@product/lib/emails'
import { NextResponse, NextRequest } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const contact = await req.json()

    await emailClient.addContactsToMarketingLists(
      [contact],
      [process.env.SENDGRID_NEWSLETTER_LIST_ID]
    )

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    return NextResponse.json(
      { success: false, message: (error as Error).message },
      { status: 500 }
    )
  }
}
