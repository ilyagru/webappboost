import OpenAI from 'openai'
import { CompletionOptions } from '../types'

// Learn more: https://sdk.vercel.ai/docs/guides/providers/openai

class OpenAIClient {
  constructor(apiKey: string) {
    this.openai = new OpenAI({ apiKey })
  }

  private openai: OpenAI

  async completion(prompt: string, options?: CompletionOptions) {
    // Construct user message.
    const userMessage: OpenAI.ChatCompletionUserMessageParam = {
      role: 'user',
      content: prompt
    }

    // Construct initial system message.
    const messages: OpenAI.ChatCompletionMessageParam[] =
      options?.initialMessage
        ? [options.initialMessage, userMessage]
        : [userMessage]

    // Request the OpenAI API for the response based on the prompt.
    const response = await this.openai.chat.completions.create({
      stream: true,
      model: options?.model ?? 'gpt-3.5-turbo',
      temperature: options?.temperature,
      top_p: options?.topP,
      max_tokens: options?.maxTokens,
      messages
    })

    return response
  }
}

export { OpenAIClient }
