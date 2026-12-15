import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, LoaderCircle, LockKeyhole, RotateCcw } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import PageHeader from '../components/PageHeader.jsx'
import ImageDropzone from '../components/ui/upload/ImageDropzone.jsx'
import ImagePreview from '../components/ui/upload/ImagePreview.jsx'
import ImageTypeSelector from '../components/ui/upload/ImageTypeSelector.jsx'
import LocationFields from '../components/ui/upload/LocationFields.jsx'
import useImageUpload from '../hooks/useImageUpload.js'
import { isSupabaseConfigured } from '../lib/supabase.js'
import { createReport } from '../services/reportService.js'
import {
  removeReportImage,
  uploadReportImage,
} from '../services/storageService.js'
import './ImageAnalysis.css'

const initialLocationValues = {
  locationName: '',
  latitude: '',
  longitude: '',
  description: '',
}

const coordinateErrors = (values) => {
  const errors = {}
  const latitude = Number(values.latitude)
  const longitude = Number(values.longitude)

  if (
    values.latitude.trim() &&
    (!Number.isFinite(latitude) || latitude < -90 || latitude > 90)
  ) {
    errors.latitude = 'Enter a latitude between -90 and 90.'
  }

  if (
    values.longitude.trim() &&
    (!Number.isFinite(longitude) || longitude < -180 || longitude > 180)
  ) {
    errors.longitude = 'Enter a longitude between -180 and 180.'
  }

  return errors
}

function ImageAnalysis() {
  const navigate = useNavigate()
  const [imageType, setImageType] = useState('road')
  const [locationValues, setLocationValues] = useState(initialLocationValues)
  const [locationErrors, setLocationErrors] = useState({})
  const [isPreparing, setIsPreparing] = useState(false)
  const [isReady, setIsReady] = useState(false)
  const timeoutRef = useRef(null)
  const fileInputRef = useRef(null)
  const {
    clearFile,
    dimensions,
    error,
    file,
    previewUrl,
    selectFile,
    setError,
  } = useImageUpload()

  useEffect(
    () => () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    },
    [],
  )

  const handleReplace = () => {
    if (!fileInputRef.current) {
      const input = document.createElement('input')
      input.type = 'file'
      input.accept = 'image/jpeg,image/png,image/webp'
      input.onchange = (event) => selectFile(event.target.files?.[0])
      fileInputRef.current = input
    }
    fileInputRef.current.value = ''
    fileInputRef.current.click()
  }

  const handleReset = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
    clearFile()
    setImageType('road')
    setLocationValues(initialLocationValues)
    setLocationErrors({})
    setIsPreparing(false)
    setIsReady(false)
  }

  const handlePrepare = async () => {
    const nextLocationErrors = coordinateErrors(locationValues)
    setLocationErrors(nextLocationErrors)

    if (!file) {
      setError('Select an image before preparing it for analysis.')
      return
    }

    if (Object.keys(nextLocationErrors).length > 0) {
      return
    }

    if (!isSupabaseConfigured) {
      setError(
        'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.local.',
      )
      return
    }

    setIsPreparing(true)
    setIsReady(false)
    setError('')

    const reportId = crypto.randomUUID()
    let uploadedPath = ''

    try {
      const uploadedImage = await uploadReportImage(reportId, file)
      uploadedPath = uploadedImage.path

      const latitude =
        locationValues.latitude.trim() === ''
          ? null
          : Number(locationValues.latitude)
      const longitude =
        locationValues.longitude.trim() === ''
          ? null
          : Number(locationValues.longitude)

      await createReport({
        id: reportId,
        imageName: file.name,
        imageType,
        originalImagePath: uploadedPath,
        locationName: locationValues.locationName,
        latitude,
        longitude,
        description: locationValues.description,
      })

      setIsReady(true)
      timeoutRef.current = setTimeout(() => {
        navigate(`/analysis/${reportId}`, {
          state: { uploadSucceeded: true },
        })
      }, 500)
    } catch (uploadError) {
      if (uploadedPath) {
        try {
          await removeReportImage(uploadedPath)
        } catch (cleanupError) {
          setError(
            `${uploadError.message} Cleanup also failed: ${cleanupError.message}`,
          )
          setIsPreparing(false)
          return
        }
      }

      setError(uploadError.message)
      setIsPreparing(false)
    }
  }

  return (
    <div className="analysis-page">
      <PageHeader
        title="Image Analysis"
        description="Upload road or satellite imagery for future AI-powered condition assessment."
      />

      <div className="analysis-local-note">
        <LockKeyhole size={17} aria-hidden="true" />
        <span>
          Images are uploaded only when you choose Prepare for Analysis.
        </span>
      </div>

      <Card padding="large" className="analysis-section-card">
        <div className="analysis-section-heading">
          <span>1</span>
          <div>
            <h2>Select image type</h2>
            <p>Choose the type of imagery you are preparing.</p>
          </div>
        </div>
        <ImageTypeSelector value={imageType} onChange={setImageType} />
      </Card>

      <Card padding="large" className="analysis-section-card">
        <div className="analysis-section-heading">
          <span>2</span>
          <div>
            <h2>Add an image</h2>
            <p>Drag and drop a supported image or browse from your device.</p>
          </div>
        </div>

        {file ? (
          <ImagePreview
            dimensions={dimensions}
            error={error}
            file={file}
            previewUrl={previewUrl}
            onRemove={clearFile}
            onReplace={handleReplace}
          />
        ) : (
          <ImageDropzone error={error} onFileSelected={selectFile} />
        )}
      </Card>

      <Card padding="large" className="analysis-section-card">
        <div className="analysis-section-heading">
          <span>3</span>
          <div>
            <h2>Location information</h2>
            <p>Add optional context without requiring coordinates.</p>
          </div>
        </div>
        <LocationFields
          values={locationValues}
          errors={locationErrors}
          onChange={setLocationValues}
        />
      </Card>

      <Card padding="large" className="analysis-action-card">
        <div>
          <Badge variant={isReady ? 'success' : 'pending'}>
            {isReady ? 'READY FOR FUTURE ANALYSIS' : 'LOCAL PREVIEW'}
          </Badge>
          <h2>Prepare for Analysis</h2>
          <p>
            Validate the selected image and optional location details. This action does
            not run AI analysis or create a risk prediction.
          </p>
        </div>
        <div className="analysis-action-buttons">
          <Button
            variant="primary"
            size="large"
            onClick={handlePrepare}
            disabled={!file || isPreparing}
          >
            {isPreparing ? (
              <>
                <LoaderCircle className="analysis-spinner" size={18} aria-hidden="true" />
                Preparing...
              </>
            ) : (
              'Prepare for Analysis'
            )}
          </Button>
          {(file || isReady) && (
            <Button variant="outline" onClick={handleReset}>
              <RotateCcw size={17} aria-hidden="true" />
              Reset
            </Button>
          )}
        </div>

        {isReady && (
          <div className="analysis-success" role="status">
            <CheckCircle2 size={21} aria-hidden="true" />
            <div>
              <strong>Image uploaded successfully. The report is pending analysis.</strong>
              <p>Opening the report details...</p>
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}

export default ImageAnalysis
