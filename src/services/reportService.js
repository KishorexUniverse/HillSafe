import { getSupabaseClient, getSupabaseErrorMessage } from '../lib/supabase.js'
import { HILLSAFE_STORAGE_BUCKET } from './storageService.js'

const reportSelect = `
  *,
  analysis_results (
    id,
    road_damage_data,
    landslide_data,
    risk_assessment_data,
    annotated_image_path,
    model_version,
    analyzed_at
  )
`

const normalizeRiskLevel = (riskAssessmentData) => {
  const riskLevel = riskAssessmentData?.risk_level

  if (
    ['low', 'moderate', 'high', 'critical'].includes(
      String(riskLevel).toLowerCase(),
    )
  ) {
    return String(riskLevel).toLowerCase()
  }

  return 'unknown'
}

export const normalizeReport = (report) => {
  const analysisResult = report.analysis_results?.[0] || null
  const supabase = getSupabaseClient()
  const originalImageUrl = report.original_image_path
    ? supabase.storage
        .from(HILLSAFE_STORAGE_BUCKET)
        .getPublicUrl(report.original_image_path).data.publicUrl
    : ''
  const annotatedImageUrl = analysisResult?.annotated_image_path
    ? supabase.storage
        .from(HILLSAFE_STORAGE_BUCKET)
        .getPublicUrl(analysisResult.annotated_image_path).data.publicUrl
    : ''

  return {
    id: report.id,
    imageName: report.image_name,
    imageType: report.image_type,
    originalImageUrl,
    locationName: report.location_name || '',
    latitude: report.latitude,
    longitude: report.longitude,
    description: report.description || '',
    analysisStatus: report.analysis_status,
    createdAt: report.created_at,
    updatedAt: report.updated_at,
    analysisResult: analysisResult
      ? {
          roadDamageData: analysisResult.road_damage_data,
          landslideData: analysisResult.landslide_data,
          riskAssessmentData: analysisResult.risk_assessment_data,
          annotatedImageUrl,
          modelVersion: analysisResult.model_version || '',
          analyzedAt: analysisResult.analyzed_at,
        }
      : null,
    riskLevel: normalizeRiskLevel(
      analysisResult?.risk_assessment_data,
    ),
  }
}

export const createReport = async ({
  id,
  imageName,
  imageType,
  originalImagePath,
  locationName,
  latitude,
  longitude,
  description,
}) => {
  const supabase = getSupabaseClient()
  const { data, error } = await supabase
    .from('reports')
    .insert({
      id,
      image_name: imageName,
      image_type: imageType,
      original_image_path: originalImagePath,
      location_name: locationName || null,
      latitude,
      longitude,
      description: description || null,
      analysis_status: 'pending',
    })
    .select(reportSelect)
    .single()

  if (error) {
    throw new Error(
      getSupabaseErrorMessage(error, 'The report record could not be created.'),
    )
  }

  return normalizeReport(data)
}

export const getReports = async () => {
  const supabase = getSupabaseClient()
  const { data, error } = await supabase
    .from('reports')
    .select(reportSelect)
    .order('created_at', { ascending: false })

  if (error) {
    throw new Error(
      getSupabaseErrorMessage(error, 'Saved reports could not be loaded.'),
    )
  }

  return (data || []).map(normalizeReport)
}

export const getReportById = async (reportId) => {
  const supabase = getSupabaseClient()
  const { data, error } = await supabase
    .from('reports')
    .select(reportSelect)
    .eq('id', reportId)
    .maybeSingle()

  if (error) {
    throw new Error(
      getSupabaseErrorMessage(error, 'The report could not be loaded.'),
    )
  }

  return data ? normalizeReport(data) : null
}
