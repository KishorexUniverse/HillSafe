import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Badge from '../ui/Badge.jsx'
import Card from '../ui/Card.jsx'

const statusLabels = {
  pending: 'Pending',
  processing: 'Processing',
  completed: 'Completed',
  failed: 'Failed',
}

const statusVariants = {
  pending: 'pending',
  processing: 'moderate',
  completed: 'success',
  failed: 'failed',
}

const formatDate = (date) =>
  new Intl.DateTimeFormat('en', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(date))

function ReportCards({ reports }) {
  return (
    <div className="reports-card-list">
      {reports.map((report) => (
        <Card key={report.id} padding="default" className="report-mobile-card">
          <div className="report-mobile-card-top">
            <div>
              <span className="reports-id">{report.id}</span>
              <h2>{report.imageName}</h2>
            </div>
            <Badge variant={statusVariants[report.status]}>
              {statusLabels[report.status]}
            </Badge>
          </div>
          <dl>
            <div>
              <dt>Location</dt>
              <dd>{report.location}</dd>
            </div>
            <div>
              <dt>Image type</dt>
              <dd>{report.imageType}</dd>
            </div>
            <div>
              <dt>Upload date</dt>
              <dd>{formatDate(report.uploadDate)}</dd>
            </div>
            <div>
              <dt>Risk level</dt>
              <dd>
                <Badge variant="pending">
                  {report.riskLevel === 'unavailable'
                    ? 'Unavailable'
                    : report.riskLevel}
                </Badge>
              </dd>
            </div>
          </dl>
          <Link className="reports-view-link" to={`/analysis/${report.id}`}>
            View report
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </Card>
      ))}
    </div>
  )
}

export default ReportCards
