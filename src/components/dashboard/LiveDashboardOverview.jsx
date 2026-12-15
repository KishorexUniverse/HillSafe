import { ArrowRight, Database, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import useReports from '../../hooks/useReports.js'
import { isSupabaseConfigured } from '../../lib/supabase.js'
import Badge from '../ui/Badge.jsx'
import Button from '../ui/Button.jsx'
import Card from '../ui/Card.jsx'

function LiveDashboardOverview() {
  const { error, isLoading, loadReports, reports } = useReports('live')
  const pendingCount = reports.filter(
    (report) => report.analysisStatus === 'pending',
  ).length
  const completedCount = reports.filter(
    (report) => report.analysisStatus === 'completed',
  ).length
  const locatedCount = reports.filter(
    (report) =>
      Number.isFinite(report.latitude) && Number.isFinite(report.longitude),
  ).length

  return (
    <Card padding="large" className="live-dashboard-overview">
      <div className="live-dashboard-heading">
        <div>
          <Badge variant={isSupabaseConfigured ? 'success' : 'pending'}>
            {isSupabaseConfigured ? 'SAVED REPORTS' : 'SUPABASE NOT CONFIGURED'}
          </Badge>
          <h2>Database overview</h2>
          <p>Current saved report counts from Supabase.</p>
        </div>
        {isSupabaseConfigured && (
          <Button variant="outline" onClick={loadReports}>
            Refresh
          </Button>
        )}
      </div>

      {isLoading ? (
        <p className="live-dashboard-message" role="status">
          Loading saved reports...
        </p>
      ) : error ? (
        <div className="live-dashboard-error" role="alert">
          <Database size={20} aria-hidden="true" />
          <div>
            <strong>Saved reports unavailable</strong>
            <p>{error}</p>
          </div>
        </div>
      ) : (
        <>
          <div className="live-dashboard-stats">
            <div>
              <span>Total reports</span>
              <strong>{reports.length}</strong>
            </div>
            <div>
              <span>Pending analysis</span>
              <strong>{pendingCount}</strong>
            </div>
            <div>
              <span>Completed analysis</span>
              <strong>{completedCount}</strong>
            </div>
            <div>
              <span>With coordinates</span>
              <strong>{locatedCount}</strong>
            </div>
          </div>

          {reports.length > 0 ? (
            <div className="live-dashboard-recent">
              <div className="live-dashboard-recent-heading">
                <h3>Recent saved reports</h3>
                <Link to="/reports">
                  View all
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
              <div className="live-dashboard-report-list">
                {reports.slice(0, 4).map((report) => (
                  <Link key={report.id} to={`/analysis/${report.id}`}>
                    <span>
                      <strong>{report.locationName || 'Unnamed location'}</strong>
                      <small>{report.imageName}</small>
                    </span>
                    <span className="live-dashboard-report-meta">
                      <Badge variant="pending">{report.analysisStatus}</Badge>
                      {Number.isFinite(report.latitude) &&
                        Number.isFinite(report.longitude) && (
                          <MapPin size={15} aria-hidden="true" />
                        )}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <p className="live-dashboard-message">
              No saved reports have been created yet.
            </p>
          )}
        </>
      )}
    </Card>
  )
}

export default LiveDashboardOverview
