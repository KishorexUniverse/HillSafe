import { CheckCircle2, CircleDashed, LoaderCircle, TriangleAlert } from 'lucide-react'
import Badge from '../ui/Badge.jsx'

const statusConfig = {
  pending: {
    label: 'Pending',
    badge: 'pending',
    icon: CircleDashed,
    message: 'This report is waiting to be processed.',
  },
  processing: {
    label: 'Processing',
    badge: 'moderate',
    icon: LoaderCircle,
    message: 'Analysis is currently in progress.',
  },
  completed: {
    label: 'Completed',
    badge: 'success',
    icon: CheckCircle2,
    message: 'Analysis results are available.',
  },
  failed: {
    label: 'Failed',
    badge: 'failed',
    icon: TriangleAlert,
    message: 'Analysis could not be completed.',
  },
}

function AnalysisStatus({ status = 'pending' }) {
  const config = statusConfig[status] || statusConfig.pending
  const Icon = config.icon

  return (
    <div className={`analysis-status analysis-status-${status}`}>
      <span className="analysis-status-icon" aria-hidden="true">
        <Icon size={22} className={status === 'processing' ? 'analysis-spinner' : ''} />
      </span>
      <div>
        <Badge variant={config.badge}>{config.label}</Badge>
        <p>{config.message}</p>
      </div>
    </div>
  )
}

export default AnalysisStatus
