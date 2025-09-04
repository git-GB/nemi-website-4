import { useState, useEffect } from 'react'

interface UsePayloadDataOptions {
  endpoint: string
  params?: Record<string, string>
}

export function usePayloadData<T>({ endpoint, params }: UsePayloadDataOptions) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const url = new URL(`/api/content/${endpoint}`, window.location.origin)
        
        if (params) {
          Object.entries(params).forEach(([key, value]) => {
            url.searchParams.set(key, value)
          })
        }
        
        const response = await fetch(url.toString())
        
        if (!response.ok) {
          throw new Error(`Failed to fetch data: ${response.statusText}`)
        }
        
        const result = await response.json()
        setData(result)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [endpoint, JSON.stringify(params)])

  return { data, loading, error }
}
