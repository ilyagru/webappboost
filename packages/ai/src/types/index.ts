import OpenAI from 'openai'

export type CompletionOptions = {
  model?: string
  temperature?: number
  topP?: number
  maxTokens?: number
  initialMessage?: OpenAI.ChatCompletionMessageParam
}
