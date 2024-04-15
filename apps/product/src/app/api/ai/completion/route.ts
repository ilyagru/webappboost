import { OpenAIStream, StreamingTextResponse } from 'ai'
import { openAiClient } from '@product/lib/ai'
import { CompletionOptionsSchema } from '@product/lib/schemas'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const { prompt, options } = await req.json()

  const validatedFields = CompletionOptionsSchema.safeParse(options)

  if (!validatedFields.success) {
    return NextResponse.json({ error: 'Invalid options.' }, { status: 500 })
  }

  // Ask OpenAI for a streaming chat completion given the prompt.
  const response = await openAiClient.completion(prompt, options)

  // Convert the response into a friendly text-stream.
  const stream = OpenAIStream(response)
  // Respond with the stream.
  return new StreamingTextResponse(stream)
}
