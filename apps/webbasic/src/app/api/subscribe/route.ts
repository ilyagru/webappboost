import { NextResponse } from 'next/server'

export async function POST() {
  try {
    return NextResponse.json({ success: "You're subscribed." }, { status: 200 })
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 500 }
    )
  }
}
