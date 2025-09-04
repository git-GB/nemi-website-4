'use client'

import { useState, useEffect } from 'react'

interface NavigationItem {
  label: string
  type: 'internal' | 'external' | 'page'
  url?: string
  page?: {
    slug: string
  }
  openInNewTab?: boolean
}

interface NavigationData {
  mainMenu: NavigationItem[]
  footerMenu: NavigationItem[]
}

export function useNavigation() {
  const [navigation, setNavigation] = useState<NavigationData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchNavigation = async () => {
      try {
        setLoading(true)
        const response = await fetch('/api/content/navigation')
        const result = await response.json()
        
        if (result.success) {
          setNavigation(result.data)
        } else {
          setNavigation(result.fallback)
        }
      } catch (err) {
        console.error('Error fetching navigation:', err)
        setError('Failed to load navigation')
        // Fallback navigation
        setNavigation({
          mainMenu: [
            { label: 'Home', type: 'internal', url: '/', openInNewTab: false },
            { label: 'About Us', type: 'internal', url: '/about', openInNewTab: false },
            { label: 'Campaigns', type: 'internal', url: '/campaigns', openInNewTab: false },
            { label: 'Research & Policy', type: 'internal', url: '/research-policy', openInNewTab: false },
            { label: 'Media & Press', type: 'internal', url: '/media-press', openInNewTab: false },
            { label: 'Get Involved', type: 'internal', url: '/get-involved', openInNewTab: false },
            { label: 'Events', type: 'internal', url: '/events', openInNewTab: false },
            { label: 'Contact', type: 'internal', url: '/contact', openInNewTab: false },
          ],
          footerMenu: []
        })
      } finally {
        setLoading(false)
      }
    }

    fetchNavigation()
  }, [])

  return { navigation, loading, error }
}
