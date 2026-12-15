import { CircleDashed } from 'lucide-react'
import Card from '../ui/Card.jsx'

function AnalysisResultSection({
  description,
  emptyMessage = 'No analysis data is available yet.',
  items = [],
  title,
}) {
  return (
    <Card padding="large" className="analysis-result-section">
      <div className="analysis-result-section-header">
        <div>
          <h2>{title}</h2>
          {description && <p>{description}</p>}
        </div>
      </div>

      {items.length > 0 ? (
        <dl className="analysis-result-list">
          {items.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value || 'Unavailable'}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <div className="analysis-result-empty">
          <CircleDashed size={20} aria-hidden="true" />
          <span>{emptyMessage}</span>
        </div>
      )}
    </Card>
  )
}

export default AnalysisResultSection
