'use client'

import sanityClient from '@web-basic/lib/cms'
import { ImageAsset } from '@webappboost/cms'
import { useNextSanityImage } from 'next-sanity-image'
import Image from 'next/image'

type CmsImageProps = {
  source: ImageAsset
  alt: string
  priority?: boolean
  className?: string
}

export default function CmsImage({
  source,
  alt,
  priority,
  className
}: CmsImageProps) {
  const imageProps = useNextSanityImage(sanityClient.client, source)

  return (
    <figure className="block">
      <Image
        {...imageProps}
        className={className}
        sizes="(max-width: 800px) 100vw, 800px"
        alt={alt}
        priority={priority}
      />
    </figure>
  )
}
