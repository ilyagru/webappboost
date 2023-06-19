import { NextResponse, NextRequest } from 'next/server'

export async function GET() {
  return NextResponse.json({ welcomeString: `Hello` })
}

export async function POST(request: NextRequest) {
  const { name } = await request.json()

  return NextResponse.json({ welcomeString: `Hello ${name}` })
}
