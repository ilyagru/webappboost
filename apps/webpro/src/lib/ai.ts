import { OpenAIClient } from '@webappboost/ai'

const openAiClient = new OpenAIClient(process.env.OPENAI_API_KEY)

export { openAiClient }
