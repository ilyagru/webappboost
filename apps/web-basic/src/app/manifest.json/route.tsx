import { NextResponse } from 'next/server'
import config from '@web-basic/config'

// Learn more: https://web.dev/learn/pwa/web-app-manifest/

const manifest = {
  name: config.appName,
  short_name: config.appName,
  description: config.description,
  display: 'standalone',
  start_url: '/?source=pwa',
  scope: '/',
  theme_color: 'hsl(222.2 84% 4.9%)',
  background_color: 'hsl(0 0% 100%)',
  lang: config.locale,
  orientation: 'portrait',
  icons: [
    {
      src: '/icons/icon-192x192.png',
      sizes: '192x192',
      type: 'image/png'
    },
    {
      src: '/icons/icon-384x384.png',
      sizes: '384x384',
      type: 'image/png'
    },
    {
      src: '/icons/icon-512x512.png',
      sizes: '512x512',
      type: 'image/png'
    },
    {
      src: '/icons/icon-512x512.png',
      type: 'image/png',
      sizes: '512x512',
      purpose: 'any maskable'
    }
  ]
}

export async function GET() {
  return NextResponse.json(manifest, {
    status: 200,
    statusText: 'ok',
    headers: { 'Content-Type': 'application/json' }
  })
}
