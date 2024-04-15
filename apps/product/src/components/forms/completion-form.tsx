'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { CompletionOptionsSchema } from '@product/lib/schemas'
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Button,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Icons,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
  useForm
} from '@webappboost/ui'
import { useCompletion } from 'ai/react'
import { useCallback } from 'react'
import { z } from 'zod'

export default function CompletionForm() {
  const optionsForm = useForm<z.infer<typeof CompletionOptionsSchema>>({
    resolver: zodResolver(CompletionOptionsSchema),
    defaultValues: {
      model: 'gpt-3.5-turbo',
      temperature: '',
      topP: '',
      maxTokens: '',
      initialMessage: {
        role: 'system'
      }
    }
  })

  // Transform input values into the API format, omitting empty strings.
  const getCompletionOptionsValues = useCallback(() => {
    const options = optionsForm.getValues()

    return {
      ...options,
      temperature: options.temperature || undefined,
      topP: options.topP || undefined,
      maxTokens: options.maxTokens || undefined,
      initialMessage:
        (options.initialMessage?.content && options.initialMessage) || undefined
    }
  }, [optionsForm])

  const {
    completion,
    input,
    handleInputChange,
    handleSubmit,
    error,
    isLoading
  } = useCompletion({
    api: '/api/ai/completion',
    body: {
      options: getCompletionOptionsValues()
    }
  })

  return (
    <div className="grid flex-1 gap-4 overflow-auto md:grid-cols-2 lg:grid-cols-3">
      <div className="relative hidden flex-col items-start gap-8 md:flex">
        <Form {...optionsForm}>
          <form className="grid w-full items-start gap-6">
            <fieldset className="grid gap-6 rounded-md border p-4">
              <legend className="-ml-1 px-1 text-sm font-medium">
                Settings
              </legend>

              <FormField
                control={optionsForm.control}
                name="model"
                render={({ field }) => (
                  <FormItem className="grid gap-2">
                    <FormLabel>Model</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      disabled={isLoading}
                    >
                      <FormControl>
                        <SelectTrigger className="items-start [&_[data-description]]:hidden">
                          <SelectValue placeholder="Select a model" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="gpt-3.5-turbo">
                          <div className="flex items-start gap-3">
                            <div className="grid gap-0.5">
                              <p className="font-medium">GPT 3.5-turbo</p>
                              <p className="text-xs" data-description>
                                Performance and speed for efficiency.
                              </p>
                            </div>
                          </div>
                        </SelectItem>
                        <SelectItem value="gpt-4">
                          <div className="flex items-start gap-3">
                            <div className="grid gap-0.5">
                              <p className="font-medium">GPT-4</p>
                              <p className="text-xs" data-description>
                                Best model for general use cases.
                              </p>
                            </div>
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={optionsForm.control}
                name="temperature"
                render={({ field }) => (
                  <FormItem className="grid gap-2">
                    <FormLabel>Temperature</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="0.4"
                        type="number"
                        step={0.1}
                        disabled={isLoading}
                        onChange={(event) =>
                          field.onChange(
                            event.target.value && event.target.valueAsNumber
                          )
                        }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={optionsForm.control}
                  name="topP"
                  render={({ field }) => (
                    <FormItem className="grid gap-2">
                      <FormLabel>Top P</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          placeholder="0.4"
                          type="number"
                          step={0.1}
                          disabled={isLoading}
                          onChange={(event) =>
                            field.onChange(
                              event.target.value && event.target.valueAsNumber
                            )
                          }
                        />
                      </FormControl>

                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={optionsForm.control}
                  name="maxTokens"
                  render={({ field }) => (
                    <FormItem className="grid gap-2">
                      <FormLabel>Max Tokens</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          placeholder="256"
                          type="number"
                          disabled={isLoading}
                          onChange={(event) =>
                            field.onChange(
                              event.target.value && event.target.valueAsNumber
                            )
                          }
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </fieldset>

            <fieldset className="grid gap-6 rounded-md border p-4">
              <legend className="-ml-1 px-1 text-sm font-medium">
                Initial Message
              </legend>

              <FormField
                control={optionsForm.control}
                name="initialMessage.role"
                render={({ field }) => (
                  <FormItem className="grid gap-2">
                    <FormLabel>Role</FormLabel>
                    <Select
                      disabled={isLoading}
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a role" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="system">System</SelectItem>
                        <SelectItem value="user">User</SelectItem>
                        <SelectItem value="assistant">Assistant</SelectItem>
                      </SelectContent>
                    </Select>

                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={optionsForm.control}
                name="initialMessage.content"
                render={({ field }) => (
                  <FormItem className="grid gap-2">
                    <FormLabel>Content</FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        placeholder="You are a..."
                        className="min-h-[9.5rem]"
                        disabled={isLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </fieldset>
          </form>
        </Form>

        {error && (
          <Alert variant="destructive" className=" max-h-28 overflow-hidden">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error.message}</AlertDescription>
          </Alert>
        )}
      </div>

      <div className="bg-muted/50 relative flex h-full min-h-[30vh] flex-col rounded-md p-4 lg:col-span-2">
        <Badge variant="outline" className="absolute right-3 top-3">
          Output
        </Badge>

        <div className="mt-6 flex-1">{completion}</div>

        <form
          className="bg-background focus-within:ring-ring relative overflow-hidden rounded-md border focus-within:ring-1"
          onSubmit={handleSubmit}
        >
          <Label htmlFor="message" className="sr-only">
            Message
          </Label>
          <Textarea
            id="message"
            placeholder="Ask AI..."
            value={input}
            onChange={handleInputChange}
            required
            disabled={isLoading}
            className="min-h-12 resize-none border-0 p-3 shadow-none focus-visible:ring-0"
          />

          <div className="flex items-center p-3 pt-0">
            <Button
              loading={isLoading}
              type="submit"
              size="sm"
              className="ml-auto gap-1.5"
            >
              Send
              <Icons.CornerDownLeft className="size-3.5" />
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
