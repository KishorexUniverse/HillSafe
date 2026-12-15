import { useRef, useState } from 'react'
import { ImagePlus, Upload } from 'lucide-react'
import Button from '../Button.jsx'

function ImageDropzone({ error, onFileSelected }) {
  const inputRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)

  const handleFiles = (files) => {
    if (files?.[0]) {
      onFileSelected(files[0])
    }
  }

  const handleDrop = (event) => {
    event.preventDefault()
    setIsDragging(false)
    handleFiles(event.dataTransfer.files)
  }

  return (
    <div>
      <div
        className={`image-dropzone ${isDragging ? 'is-dragging' : ''} ${error ? 'has-error' : ''}`}
        onDragEnter={(event) => {
          event.preventDefault()
          setIsDragging(true)
        }}
        onDragOver={(event) => event.preventDefault()}
        onDragLeave={(event) => {
          event.preventDefault()
          setIsDragging(false)
        }}
        onDrop={handleDrop}
      >
        <span className="image-dropzone-icon" aria-hidden="true">
          <ImagePlus size={28} />
        </span>
        <h2>Drop an image here</h2>
        <p>JPG, JPEG, PNG, or WebP up to 10 MB.</p>
        <Button
          variant="outline"
          onClick={() => inputRef.current?.click()}
          type="button"
        >
          <Upload size={17} aria-hidden="true" />
          Browse files
        </Button>
        <input
          ref={inputRef}
          className="image-file-input"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={(event) => handleFiles(event.target.files)}
          aria-label="Choose an image for local preview"
        />
      </div>
      {error && (
        <p className="image-validation-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export default ImageDropzone
