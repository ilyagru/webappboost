import { NextResponse } from 'next/server'

export async function POST() {
  try {
    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    return NextResponse.json({ success: false }, { status: 500 })
  }
}
