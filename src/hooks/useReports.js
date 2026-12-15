import { useCallback, useEffect, useState } from 'react'
import { isSupabaseConfigured } from '../lib/supabase.js'
import { getReports } from '../services/reportService.js'

function useReports(source) {
  const [reports, setReports] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const loadReports = useCallback(async () => {
    setIsLoading(true)
    setError('')

    if (source === 'demo') {
      setReports([])
      setIsLoading(false)
      return
    }

    if (!isSupabaseConfigured) {
      setReports([])
      setError(
        'Supabase is not configured. Add the public URL and anonymous key to .env.local.',
      )
      setIsLoading(false)
      return
    }

    try {
      setReports(await getReports())
    } catch (requestError) {
      setReports([])
      setError(requestError.message)
    } finally {
      setIsLoading(false)
    }
  }, [source])

  useEffect(() => {
    loadReports()
  }, [loadReports])

  return {
    error,
    isLoading,
    loadReports,
    reports,
  }
}

export default useReports
