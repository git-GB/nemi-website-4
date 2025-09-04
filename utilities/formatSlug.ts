import type { FieldHook } from 'payload'

export const formatSlug = (collection: string, fallback: string): FieldHook => {
  return async ({ data, operation, value }) => {
    if (typeof value === 'string' && value.length > 0) {
      return value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')
    }

    if (operation === 'create' || operation === 'update') {
      const fallbackData = data?.[fallback] || data?.title || data?.name
      
      if (fallbackData && typeof fallbackData === 'string') {
        return fallbackData
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '')
      }
    }

    return value
  }
}
