import { getSupabaseClient } from '../lib/supabase.js'

export const HILLSAFE_STORAGE_BUCKET = 'hillsafe-images'

const sanitizeFileName = (fileName) =>
  fileName
    .normalize('NFKD')
    .replace(/[^\w.-]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^[-.]|[-.]$/g, '')
    .toLowerCase() || 'image'

export const uploadReportImage = async (reportId, file) => {
  const supabase = getSupabaseClient()
  const uniqueFileName = `${crypto.randomUUID()}-${sanitizeFileName(file.name)}`
  const storagePath = `${reportId}/${uniqueFileName}`

  const { error } = await supabase.storage
    .from(HILLSAFE_STORAGE_BUCKET)
    .upload(storagePath, file, {
      cacheControl: '3600',
      contentType: file.type,
      upsert: false,
    })

  if (error) {
    throw new Error(`Image upload failed: ${error.message}`)
  }

  const { data } = supabase.storage
    .from(HILLSAFE_STORAGE_BUCKET)
    .getPublicUrl(storagePath)

  return {
    path: storagePath,
    publicUrl: data.publicUrl,
  }
}

export const removeReportImage = async (storagePath) => {
  const supabase = getSupabaseClient()
  const { error } = await supabase.storage
    .from(HILLSAFE_STORAGE_BUCKET)
    .remove([storagePath])

  if (error) {
    throw new Error(`Uploaded image cleanup failed: ${error.message}`)
  }
}
