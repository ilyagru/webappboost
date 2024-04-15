import CompletionForm from '@product/components/forms/completion-form'
import { H3, Separator } from '@webappboost/ui'

export default function AIPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-6 md:p-6">
      <div>
        <H3 className="text-lg font-medium">AI Completion Playground</H3>
        <p className="text-muted-foreground text-sm">
          Add your OpenAI API key and send prompts.
        </p>
      </div>

      <Separator />

      <CompletionForm />
    </div>
  )
}
