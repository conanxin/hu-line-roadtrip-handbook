import { useEffect, useState } from 'react'
import { fallbackImage, type TravelImage } from '../data/images'

type MediaImageProps = {
  image: TravelImage
  className?: string
}

export function MediaImage({ image, className }: MediaImageProps) {
  const [src, setSrc] = useState(image.src)

  useEffect(() => {
    setSrc(image.src)
  }, [image.src])

  return (
    <figure className={`media-frame ${className ?? ''}`}>
      <img
        src={src}
        alt={image.title}
        loading="lazy"
        onError={() => setSrc(fallbackImage)}
      />
      <figcaption>
        <strong>{image.title}</strong>
        <span>{image.caption}</span>
        <a href={image.source} target="_blank" rel="noreferrer">
          {image.author} · {image.license}
        </a>
      </figcaption>
    </figure>
  )
}
