import { useEffect, useState } from 'react'
import { ArrowLeft, LoaderCircle } from 'lucide-react'
import { Link, useLocation, useParams } from 'react-router-dom'
import AnalysisAnnotation from '../components/analysis/AnalysisAnnotation.jsx'
import AnalysisImagePanel from '../components/analysis/AnalysisImagePanel.jsx'
import AnalysisMetadata from '../components/analysis/AnalysisMetadata.jsx'
import AnalysisResultSection from '../components/analysis/AnalysisResultSection.jsx'
import AnalysisStatus from '../components/analysis/AnalysisStatus.jsx'
import Badge from '../components/ui/Badge.jsx'
import Card from '../components/ui/Card.jsx'
import { isSupabaseConfigured } from '../lib/supabase.js'
import { getReportById } from '../services/reportService.js'
import './AnalysisResults.css'

const isUuid = (value) =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    value,
  )

const toResultItems = (data) => {
  if (!data) {
    return []
  }

  if (Array.isArray(data)) {
    return data.map((item, index) => ({
      label: item?.label || item?.name || `Item ${index + 1}`,
      value:
        item?.value ??
        item?.description ??
        (typeof item === 'string' ? item : JSON.stringify(item)),
    }))
  }

  if (typeof data === 'object') {
    return Object.entries(data).map(([label, value]) => ({
      label: label.replaceAll('_', ' '),
      value:
        typeof value === 'object' && value !== null
          ? JSON.stringify(value)
          : String(value),
    }))
  }

  return [{ label: 'Result', value: String(data) }]
}

function AnalysisResults() {
  const { id } = useParams()
  const location = useLocation()
  const [report, setReport] = useState(null)
  const [isLoading, setIsLoading] = useState(isSupabaseConfigured && isUuid(id))
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isSupabaseConfigured || !isUuid(id)) {
      setIsLoading(false)
      return
    }

    let isCurrent = true

    const loadReport = async () => {
      try {
        const savedReport = await getReportById(id)
        if (isCurrent) {
          setReport(savedReport)
          setError(savedReport ? '' : 'This report could not be found.')
        }
      } catch (requestError) {
        if (isCurrent) {
          setError(requestError.message)
        }
      } finally {
        if (isCurrent) {
          setIsLoading(false)
        }
      }
    }

    loadReport()

    return () => {
      isCurrent = false
    }
  }, [id])

  const status = report?.analysisStatus || 'pending'
  const metadata = {
    imageName: report?.imageName || '',
    imageType: report?.imageType
      ? report.imageType === 'road'
        ? 'Road image'
        : 'Satellite image'
      : '',
    uploadDate: report?.createdAt
      ? new Intl.DateTimeFormat('en', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }).format(new Date(report.createdAt))
      : '',
    location: report?.locationName || '',
  }
  const roadDamage = toResultItems(
    report?.analysisResult?.roadDamageData,
  )
  const landslide = toResultItems(report?.analysisResult?.landslideData)
  const riskAssessment = toResultItems(
    report?.analysisResult?.riskAssessmentData,
  )

  return (
    <div className="analysis-results-page">
      <div className="analysis-results-topline">
        <Link className="analysis-results-back" to="/reports">
          <ArrowLeft size={17} aria-hidden="true" />
          Back to reports
        </Link>
        <Badge variant="pending">REPORT {id}</Badge>
      </div>

      <header className="analysis-results-header">
        <div>
          <p className="analysis-results-eyebrow">Analysis report</p>
          <h2>Report details</h2>
          <p>
            Structured results will appear here when report and analysis data are
            available.
          </p>
        </div>
        <AnalysisStatus status={status} />
      </header>

      {isLoading && (
        <Card padding="large" className="analysis-results-loading" role="status">
          <LoaderCircle className="analysis-spinner" size={20} aria-hidden="true" />
          Loading report details...
        </Card>
      )}

      {error && (
        <Card padding="large" className="analysis-results-error" role="alert">
          <strong>Report unavailable</strong>
          <p>{error}</p>
        </Card>
      )}

      <Card padding="large" className="analysis-results-notice">
        <strong>
          {location.state?.uploadSucceeded
            ? 'Image uploaded successfully. The report is pending analysis.'
            : 'Analysis data is not available yet.'}
        </strong>
        <p>
          This report is pending. No detection results, confidence values, or risk
          scores are displayed until a verified analysis is saved.
        </p>
      </Card>

      <div className="analysis-results-grid">
        <AnalysisImagePanel
          imageUrl={report?.originalImageUrl || ''}
          imageName={metadata.imageName}
        />
        <AnalysisMetadata metadata={metadata} />
      </div>

      <div className="analysis-results-sections">
        <AnalysisResultSection
          title="Road damage analysis"
          description="Visible damage findings will be shown when available."
          items={roadDamage}
          emptyMessage="Cracks, potholes, surface deformation, and other damage findings are unavailable."
        />
        <AnalysisResultSection
          title="Landslide analysis"
          description="Terrain disturbance findings will be shown when available."
          items={landslide}
          emptyMessage="Landslide-affected area and visible terrain disturbance findings are unavailable."
        />
        <AnalysisResultSection
          title="Risk assessment"
          description="Environmental and terrain factors will be shown when available."
          items={riskAssessment}
          emptyMessage="Risk level, rainfall, slope, and environmental factors are unavailable."
        />
        <AnalysisAnnotation
          imageUrl={report?.analysisResult?.annotatedImageUrl || ''}
        />
      </div>
    </div>
  )
}

export default AnalysisResults
