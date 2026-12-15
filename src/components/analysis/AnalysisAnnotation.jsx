import { ImageOff } from 'lucide-react'
import Card from '../ui/Card.jsx'

function AnalysisAnnotation({ imageUrl }) {
  return (
    <Card padding="large" className="analysis-annotation-card">
      <div className="analysis-result-section-header">
        <div>
          <h2>Segmentation or annotation</h2>
          <p>Annotated output will appear here when a model provides it.</p>
        </div>
      </div>

      {imageUrl ? (
        <img
          className="analysis-original-image"
          src={imageUrl}
          alt="Analysis annotation"
        />
      ) : (
        <div className="analysis-image-empty compact">
          <ImageOff size={24} aria-hidden="true" />
          <strong>Annotation unavailable</strong>
          <span>No annotated image has been generated for this report.</span>
        </div>
      )}
    </Card>
  )
}

export default AnalysisAnnotation
