import { useEffect, useMemo, useState } from 'react'
import { Download, FileSearch, RotateCcw, Search } from 'lucide-react'
import ReportCards from '../components/reports/ReportCards.jsx'
import ReportsTable from '../components/reports/ReportsTable.jsx'
import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import Input from '../components/ui/Input.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Select from '../components/ui/Select.jsx'
import { demoReports } from '../data/reportsData.js'
import useReports from '../hooks/useReports.js'
import { isSupabaseConfigured } from '../lib/supabase.js'
import './Reports.css'

const PAGE_SIZE = 5

const statusOptions = [
  { value: 'all', label: 'All statuses' },
  { value: 'pending', label: 'Pending' },
  { value: 'processing', label: 'Processing' },
  { value: 'completed', label: 'Completed' },
  { value: 'failed', label: 'Failed' },
]

const imageTypeOptions = [
  { value: 'all', label: 'All image types' },
  { value: 'Road image', label: 'Road image' },
  { value: 'Satellite image', label: 'Satellite image' },
]

const riskOptions = [
  { value: 'all', label: 'All risk levels' },
  { value: 'unavailable', label: 'Unavailable' },
  { value: 'low', label: 'Low risk' },
  { value: 'moderate', label: 'Moderate risk' },
  { value: 'high', label: 'High risk' },
  { value: 'critical', label: 'Critical risk' },
]

const exportReports = (reports) => {
  const headers = [
    'Report ID',
    'Image Name',
    'Location',
    'Image Type',
    'Upload Date',
    'Analysis Status',
    'Risk Level',
  ]
  const rows = reports.map((report) => [
    report.id,
    report.imageName,
    report.location,
    report.imageType,
    report.uploadDate,
    report.status,
    report.riskLevel,
  ])
  const csv = [headers, ...rows]
    .map((row) =>
      row
        .map((value) => `"${String(value).replaceAll('"', '""')}"`)
        .join(','),
    )
    .join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = 'hillsafe-demo-reports.csv'
  anchor.style.display = 'none'
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  setTimeout(() => URL.revokeObjectURL(url), 0)
}

function Reports() {
  const [dataSource, setDataSource] = useState(
    isSupabaseConfigured ? 'live' : 'demo',
  )
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [imageType, setImageType] = useState('all')
  const [riskLevel, setRiskLevel] = useState('all')
  const [sortDirection, setSortDirection] = useState('desc')
  const [page, setPage] = useState(1)
  const {
    error,
    isLoading,
    loadReports,
    reports: savedReports,
  } = useReports(dataSource)

  const reports = useMemo(
    () =>
      dataSource === 'demo'
        ? demoReports
        : savedReports.map((report) => ({
            id: report.id,
            imageName: report.imageName,
            location: report.locationName || 'Unavailable',
            imageType:
              report.imageType === 'road' ? 'Road image' : 'Satellite image',
            uploadDate: report.createdAt,
            status: report.analysisStatus,
            riskLevel: report.riskLevel,
          })),
    [dataSource, savedReports],
  )

  const filteredReports = useMemo(() => {
    const query = search.trim().toLowerCase()

    return reports
      .filter((report) => {
        const matchesSearch =
          !query ||
          report.location.toLowerCase().includes(query) ||
          report.id.toLowerCase().includes(query)
        const matchesStatus = status === 'all' || report.status === status
        const matchesType = imageType === 'all' || report.imageType === imageType
        const matchesRisk =
          riskLevel === 'all' || report.riskLevel === riskLevel

        return matchesSearch && matchesStatus && matchesType && matchesRisk
      })
      .sort((first, second) => {
        const difference =
          new Date(first.uploadDate).getTime() -
          new Date(second.uploadDate).getTime()

        return sortDirection === 'asc' ? difference : -difference
      })
  }, [imageType, reports, riskLevel, search, sortDirection, status])

  const pageCount = Math.max(1, Math.ceil(filteredReports.length / PAGE_SIZE))
  const paginatedReports = filteredReports.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  )

  useEffect(() => {
    setPage(1)
  }, [search, status, imageType, riskLevel, sortDirection, dataSource])

  const clearFilters = () => {
    setSearch('')
    setStatus('all')
    setImageType('all')
    setRiskLevel('all')
    setSortDirection('desc')
  }

  return (
    <div className="reports-page">
      <PageHeader
        title="Reports & History"
        description="Search, filter, and review analysis reports and their available information."
      />

      <div className="reports-demo-note">
        <Badge variant={dataSource === 'demo' ? 'pending' : 'success'}>
          {dataSource === 'demo' ? 'DEMO DATA' : 'SAVED REPORTS'}
        </Badge>
        <span>
          {dataSource === 'demo'
            ? 'These records are illustrative. No report contains a verified AI result or risk classification.'
            : 'These records are loaded from Supabase. Risk levels are shown only when saved analysis data includes one.'}
        </span>
      </div>

      <div className="reports-source-tabs" role="group" aria-label="Report data source">
        <Button
          variant={dataSource === 'live' ? 'primary' : 'outline'}
          onClick={() => setDataSource('live')}
        >
          Saved reports
        </Button>
        <Button
          variant={dataSource === 'demo' ? 'primary' : 'outline'}
          onClick={() => setDataSource('demo')}
        >
          Demo data
        </Button>
        {dataSource === 'live' && (
          <Button variant="ghost" onClick={loadReports}>
            <RotateCcw size={16} aria-hidden="true" />
            Refresh
          </Button>
        )}
      </div>

      <Card padding="large" className="reports-filters-card">
        <div className="reports-filter-grid">
          <Input
            id="report-search"
            label="Search reports"
            placeholder="Search by location or report ID"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <Select
            id="report-status"
            label="Analysis status"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
          <Select
            id="report-image-type"
            label="Image type"
            value={imageType}
            onChange={(event) => setImageType(event.target.value)}
          >
            {imageTypeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
          <Select
            id="report-risk"
            label="Risk level"
            value={riskLevel}
            onChange={(event) => setRiskLevel(event.target.value)}
          >
            {riskOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
          <Select
            id="report-sort"
            label="Sort by date"
            value={sortDirection}
            onChange={(event) => setSortDirection(event.target.value)}
          >
            <option value="desc">Newest first</option>
            <option value="asc">Oldest first</option>
          </Select>
        </div>

        <div className="reports-filter-actions">
          <span>
            <Search size={16} aria-hidden="true" />
            {filteredReports.length} matching report
            {filteredReports.length === 1 ? '' : 's'}
          </span>
          <div>
            <Button variant="outline" onClick={clearFilters}>
              <RotateCcw size={16} aria-hidden="true" />
              Clear filters
            </Button>
            <Button
              variant="secondary"
              onClick={() => exportReports(filteredReports)}
              disabled={filteredReports.length === 0}
            >
              <Download size={16} aria-hidden="true" />
              Export CSV
            </Button>
          </div>
        </div>
      </Card>

      {isLoading ? (
        <Card padding="large" className="reports-state">
          <span className="reports-state-spinner" aria-hidden="true" />
          <h2>Loading reports...</h2>
          <p>Preparing the report history.</p>
        </Card>
      ) : error ? (
        <Card
          padding="large"
          className="reports-state reports-error"
          role="alert"
        >
          <FileSearch size={28} aria-hidden="true" />
          <h2>Reports unavailable</h2>
          <p>{error}</p>
          <Button variant="outline" onClick={loadReports}>
            Try again
          </Button>
        </Card>
      ) : filteredReports.length === 0 ? (
        <Card padding="large" className="reports-state">
          <FileSearch size={28} aria-hidden="true" />
          <h2>No reports found</h2>
          <p>Try changing your search or filters.</p>
          <Button variant="outline" onClick={clearFilters}>
            Clear filters
          </Button>
        </Card>
      ) : (
        <>
          <Card padding="large" className="reports-table-card">
            <ReportsTable reports={paginatedReports} />
          </Card>
          <div className="reports-mobile-view">
            <ReportCards reports={paginatedReports} />
          </div>

          <div className="reports-pagination">
            <span>
              Page {page} of {pageCount}
            </span>
            <div>
              <Button
                variant="outline"
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                disabled={page === 1}
              >
                Previous
              </Button>
              <Button
                variant="outline"
                onClick={() =>
                  setPage((current) => Math.min(pageCount, current + 1))
                }
                disabled={page === pageCount}
              >
                Next
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default Reports
