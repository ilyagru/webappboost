'use client'

import { NextStudio } from 'next-sanity/studio'
import { config } from '@webappboost/cms'

export default function Studio() {
  return <NextStudio config={config} />
}
