'use client'

import { NextStudio } from 'next-sanity/studio'
import { config } from '@webappboost/cms'

// Learn about Sanity Studio: https://www.sanity.io/docs/sanity-studio

export default function Studio() {
  return <NextStudio config={config} />
}
