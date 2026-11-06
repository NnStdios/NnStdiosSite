import { useEffect, useRef, type ImgHTMLAttributes } from 'react'
import { useInView } from 'motion/react'
import { useImageUrl, type ImageSource } from '@/lib/image'

type PictureProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & {
  /** One path, or a list from best to most compatible. See `ImageSource`. */
  src?: ImageSource
  /** Load right away instead of when the image gets close to the screen. */
  priority?: boolean
  /** Called when none of the sources can be shown. */
  onFailed?: () => void
}

/** An <img> that also takes .jxl files and source lists. */
export function Picture({ src, priority, onFailed, alt = '', onError, ...rest }: PictureProps) {
  const ref = useRef<HTMLImageElement>(null)
  const near = useInView(ref, { once: true, margin: '600px 0px' })
  const { url, failed } = useImageUrl(src, priority || near)
  const failedRef = useRef(onFailed)
  failedRef.current = onFailed

  useEffect(() => {
    if (failed) failedRef.current?.()
  }, [failed])

  return (
    <img
      ref={ref}
      src={url}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      onError={(e) => {
        onError?.(e)
        onFailed?.()
      }}
      {...rest}
    />
  )
}
