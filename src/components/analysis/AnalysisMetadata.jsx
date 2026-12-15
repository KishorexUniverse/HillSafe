import { CalendarDays, FileImage, MapPin, ScanLine } from 'lucide-react'
import Card from '../ui/Card.jsx'

const metadataItems = [
  { key: 'imageName', label: 'File name', icon: FileImage },
  { key: 'imageType', label: 'Image type', icon: ScanLine },
  { key: 'uploadDate', label: 'Upload date', icon: CalendarDays },
  { key: 'location', label: 'Location', icon: MapPin },
]

function AnalysisMetadata({ metadata }) {
  return (
    <Card padding="large" className="analysis-metadata-card">
      <div className="analysis-result-section-header">
        <div>
          <h2>Image information</h2>
          <p>Source details recorded for this report.</p>
        </div>
      </div>
      <dl className="analysis-metadata-grid">
        {metadataItems.map(({ key, label, icon: Icon }) => (
          <div key={key}>
            <dt>
              <Icon size={17} aria-hidden="true" />
              {label}
            </dt>
            <dd>{metadata[key] || 'Unavailable'}</dd>
          </div>
        ))}
      </dl>
    </Card>
  )
}

export default AnalysisMetadata
