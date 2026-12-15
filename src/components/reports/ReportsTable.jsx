import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Badge from '../ui/Badge.jsx'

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

function ReportsTable({ reports }) {
  return (
    <div className="reports-table-scroll">
      <table className="reports-table">
        <thead>
          <tr>
            <th scope="col">Report ID</th>
            <th scope="col">Image</th>
            <th scope="col">Location</th>
            <th scope="col">Image type</th>
            <th scope="col">Upload date</th>
            <th scope="col">Status</th>
            <th scope="col">Risk level</th>
            <th scope="col">Action</th>
          </tr>
        </thead>
        <tbody>
          {reports.map((report) => (
            <tr key={report.id}>
              <td>
                <span className="reports-id">{report.id}</span>
              </td>
              <td>
                <div className="reports-image-placeholder" aria-label="Image preview unavailable">
                  <span>{report.imageName.slice(0, 2).toUpperCase()}</span>
                </div>
                <span className="reports-image-name">{report.imageName}</span>
              </td>
              <td>{report.location}</td>
              <td>{report.imageType}</td>
              <td>{formatDate(report.uploadDate)}</td>
              <td>
                <Badge variant={statusVariants[report.status]}>
                  {statusLabels[report.status]}
                </Badge>
              </td>
              <td>
                <Badge variant="pending">
                  {report.riskLevel === 'unavailable'
                    ? 'Unavailable'
                    : report.riskLevel}
                </Badge>
              </td>
              <td>
                <Link className="reports-view-link" to={`/analysis/${report.id}`}>
                  View
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ReportsTable
