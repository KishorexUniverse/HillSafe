import { RefreshCw, Trash2 } from 'lucide-react'
import Button from '../Button.jsx'
import { formatFileSize } from '../../../hooks/useImageUpload.js'

function ImagePreview({
  dimensions,
  error,
  file,
  onRemove,
  onReplace,
  previewUrl,
}) {
  return (
    <section className="image-preview" aria-label="Selected image preview">
      <div className="image-preview-frame">
        <img src={previewUrl} alt={`Preview of ${file.name}`} />
      </div>
      <div className="image-preview-details">
        <div>
          <span className="image-preview-label">Selected image</span>
          <h2>{file.name}</h2>
          <p>
            {formatFileSize(file.size)}
            {dimensions && ` · ${dimensions.width} × ${dimensions.height} px`}
          </p>
        </div>
        <div className="image-preview-actions">
          <Button variant="outline" onClick={onReplace}>
            <RefreshCw size={16} aria-hidden="true" />
            Replace
          </Button>
          <Button variant="danger" onClick={onRemove}>
            <Trash2 size={16} aria-hidden="true" />
            Remove
          </Button>
        </div>
      </div>
      {error && (
        <p className="image-preview-error" role="alert">
          {error}
        </p>
      )}
    </section>
  )
}

export default ImagePreview
