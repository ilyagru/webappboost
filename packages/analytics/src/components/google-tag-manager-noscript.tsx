'use client'

type GoogleTagManagerNoScriptProps = {
  containerId: string
}

export function GoogleTagManagerNoScript({
  containerId
}: GoogleTagManagerNoScriptProps) {
  return (
    <noscript>
      <iframe
        title="Google Tag Manager noscript"
        src={`https://www.googletagmanager.com/ns.html?id=${containerId}`}
        height="0"
        width="0"
        style={{ display: 'none', visibility: 'hidden' }}
      />
    </noscript>
  )
}
