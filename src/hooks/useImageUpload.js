import { useCallback, useEffect, useRef, useState } from 'react'

const MAX_FILE_SIZE = 10 * 1024 * 1024
const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp']

export const formatFileSize = (bytes) => {
  if (bytes < 1024) {
    return `${bytes} B`
  }

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`
  }

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function useImageUpload() {
  const [file, setFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState('')
  const [dimensions, setDimensions] = useState(null)
  const [error, setError] = useState('')
  const previewUrlRef = useRef('')

  const revokePreviewUrl = useCallback(() => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current)
      previewUrlRef.current = ''
    }
  }, [])

  const clearFile = useCallback(() => {
    revokePreviewUrl()
    setFile(null)
    setPreviewUrl('')
    setDimensions(null)
    setError('')
  }, [revokePreviewUrl])

  const selectFile = useCallback(
    (nextFile) => {
      if (!nextFile) {
        return
      }

      if (!ACCEPTED_TYPES.includes(nextFile.type)) {
        setError('Unsupported file type. Choose a JPG, JPEG, PNG, or WebP image.')
        return
      }

      if (nextFile.size > MAX_FILE_SIZE) {
        setError('The selected image exceeds the 10 MB size limit.')
        return
      }

      revokePreviewUrl()

      const nextPreviewUrl = URL.createObjectURL(nextFile)
      previewUrlRef.current = nextPreviewUrl
      setFile(nextFile)
      setPreviewUrl(nextPreviewUrl)
      setDimensions(null)
      setError('')

      const image = new Image()
      image.onload = () => {
        setDimensions({ width: image.naturalWidth, height: image.naturalHeight })
      }
      image.onerror = () => {
        setError('The selected file could not be read as an image.')
        revokePreviewUrl()
        setFile(null)
        setPreviewUrl('')
        setDimensions(null)
      }
      image.src = nextPreviewUrl
    },
    [revokePreviewUrl],
  )

  useEffect(() => revokePreviewUrl, [revokePreviewUrl])

  return {
    clearFile,
    dimensions,
    error,
    file,
    previewUrl,
    selectFile,
    setError,
  }
}

export default useImageUpload
