import { getPayload } from 'payload'
import config from '@payload-config'

export const getPayloadClient = async () => {
  return await getPayload({ config })
}

// Helper function to get the base URL for API calls
export const getBaseUrl = () => {
  if (typeof window !== 'undefined') {
    // Client-side
    return window.location.origin
  }
  
  if (process.env.VERCEL_URL) {
    // Vercel deployment
    return `https://${process.env.VERCEL_URL}`
  }
  
  if (process.env.NEXT_PUBLIC_SERVER_URL) {
    // Local development or custom server
    return process.env.NEXT_PUBLIC_SERVER_URL
  }
  
  // Fallback
  return 'http://localhost:3000'
}
