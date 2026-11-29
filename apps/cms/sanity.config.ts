import { defineConfig } from 'sanity'
import { deskTool } from 'sanity/desk'
import { codeInput } from '@sanity/code-input'
import { schemaTypes } from './src/schemas'

export default defineConfig({
  name: 'Blog-CMS',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  basePath: '/studio',
  plugins: [deskTool(), codeInput()],
  schema: {
    types: schemaTypes
  }
})
