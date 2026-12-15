import { ImageOff } from 'lucide-react'
import Card from '../ui/Card.jsx'

function AnalysisImagePanel({ imageUrl, imageName }) {
  return (
    <Card padding="large" className="analysis-image-panel">
      <div className="analysis-result-section-header">
        <div>
          <h2>Uploaded image</h2>
          <p>The original image associated with this report.</p>
        </div>
      </div>

      {imageUrl ? (
        <img
          className="analysis-original-image"
          src={imageUrl}
          alt={imageName ? `Uploaded image: ${imageName}` : 'Uploaded report image'}
        />
      ) : (
        <div className="analysis-image-empty">
          <ImageOff size={28} aria-hidden="true" />
          <strong>Image unavailable</strong>
          <span>The uploaded image has not been saved for this report yet.</span>
        </div>
      )}
    </Card>
  )
}

export default AnalysisImagePanel
